/*!
 * Copyright 2011 Guangzhou Donghong Software Technology Inc.
 * Licensed under the www.jxstar.org
 */
  
/**
 * 构建统计报表表格
 * 
 * @author TonyTan
 * @version 1.0, 2011-01-01
 */
JxTotalGrid = {};
(function(){

	Ext.apply(JxTotalGrid, {
	
	/**
	* public 返回表格对象
	* data -- 参数格式{toolfn:fn, cols:[{col_code:, display:, format:, combo_code:, is_show:, col_width:},...], 
	*                  groups:[{header:, colspan:, align:'center'},...], reportId:'', reportType:'total2'}
	* 
	* 支持分页与排序显示 -- 
	  Jxstar.statParam = function(){
		  return {field_sortable:true, pagebar:true, pageSize:50};
	  };
	**/
	createGrid: function(config) {
		var self = this;
		if (!config.cols) {
			alert(jx.rpt.text01);//'统计报表没有定义字段！'
			return;
		}
		//支持字段排序
		if (config.field_sortable) {
			var cols = config.cols;
			for (var i = 0; i < cols.length; i++) {
				cols[i].sortable = true;
			}
			config.cols = cols;
		}
		//构建store
		var fields = self.createFields(config.cols);
		var scfg = {
			remoteSort: false,
			reader: new Ext.data.JsonReader({
				root: 'data.root',
				totalProperty: 'data.total'
			}, fields)
		};
		var store = new Ext.data.Store(scfg);
		
		//构建表格分组标题
		var group, titles = config.groups;
		if (titles.length > 0) {
			titles[0].colspan += 1;
			group = new Ext.ux.grid.ColumnHeaderGroup({rows: [titles]});
		}
		
		//单元格选择
		var sm = new Ext.grid.CellSelectionModel();
		
		//默认合计行字体加粗
		var vc = config.viewConfig;
		var rc = function(record, rowIndex, rp, ds) {
					//取第一个字段
					var fn = record.fields.first();
					//最后一行是合计
					if (ds.getCount()-1 == rowIndex) {
						if (record.get(fn.name) == '合计' || record.get(fn.name) == '本页小计') {
							return 'total-row';
						}
					}
					return '';
				};
		if (!vc) {
			config.viewConfig = {getRowClass:rc};
		} else if (!vc.getRowClass) {
			vc.getRowClass = rc;
		}
		
		var tcfg = {
			columns: self.createColumns(config.cols),
			border:false,
			loadMask: true,
			columnLines: true,	//显示列分隔线
			sm: sm,
			store: store,
			stripeRows: true,	//显示斑马线
			enableHdMenu: false,
			enableColumnMove: false,
			viewConfig: config.viewConfig,
			plugins: group
		};
		
		//支持本地分页显示
		if (config.pagebar) {
			var psize = config.pageSize || Jxstar.pageSize;
			tcfg.bbar = new Ext.PagingToolbar({
				deferHeight: true,
				pageSize: psize,
				store: store,
				cls: 'x-pagebar',
				plugins: new Ext.ux.JxPagerTool({pageSize:psize}),
				displayInfo: true,
				displayMsg: jx.node.rows,	//'共 {2} 条'
				emptyMsg: jx.node.datano	//'没有记录
			});
			//分页前设置起始序号
			tcfg.bbar.on('beforechange', function(b, p){
				Jxstar.startNo = p.start||0;
			});
		}
		
		//构建表格
		var totalgrid = new Ext.grid.GridPanel(tcfg);
		//添加数据钻取事件
		totalgrid.on('cellclick', self.showDrill);
		
		if (typeof config.cellsEvent == "function") config.cellsEvent(totalgrid);
		
		return totalgrid;
	},
	
	//更新工具栏中的统计参数
	updateToolbars: function(config, tbar) {
		var self = this;
		var etp = tbar.get(0);
		if (etp && etp.initialConfig.text == ' ') {tbar.remove(etp);}
		
		//统计报表支持xls模板输出；动态列报表不支持输出
		var isxls = Jxstar.systemVar.report__xls__stat||'0';
		if (isxls == '0' && config.report_xls_stat == '1') isxls = '1';
		
		var addbtn = function(ct, tb) {
			//添加统计、另存数据
			ct.add({xtype:'button', iconCls:'eb_stat', text:jx.group.stat, 
							handler:function(){self.exeStat(config.nodeid, tb, config);}});//'统计' '另存数据'
			ct.add({xtype:'button', iconCls:'eb_expxls', text:jx.group.saveas, 
							handler:function(){
								var grid = tb.ownerCt.findByType('grid')[0];
								Request.exportCSV(grid, jx.group.statdata, false, config.nodeid);
							}});
			if (isxls == '1') {
				ct.add({xtype:'button', iconCls:'eb_print', text:jx.star.bprint, handler:function(){self.outputXls(config.reportId, tbar);}});
			}
		};
		//构建工具栏，由于有相关控件的数据
		//所以在后台直接生成工具栏返回前台
		if (typeof config.toolfn == 'string') {
			config.toolfn = window.eval("("+config.toolfn+")");
		}
		var vbar = config.toolfn();
		var vtp = vbar.get(0);
		if (vtp.initialConfig.text == ' ') {vbar.remove(vtp);}
		//处理多行统计参数的显示
		if (vbar.initialConfig.rownum > 1) {
			self.addMoreTools(vbar, tbar);
			//添加统计按钮到最后一行
			var items = tbar.items.get(0).items;
			addbtn(items.itemAt(items.getCount()-1), tbar);
		} else {
			//把后台构建的工具栏元素copy到前台对象中
			vbar.items.each(function(item){
				tbar.addButton(item);
			}); 
			//添加统计按钮
			addbtn(tbar, tbar);
			
			//处理多语言
			self.langTotal(config, tbar);
		}
		tbar.doLayout();
		
		//给缺省值
		self.setToolDefault(tbar);
	},
	
	//添加多行统计参数
	addMoreTools: function(vbar, tbar) {
		//如果有多行参数，则有属性：rownum:2, rowstr:'1,2' 各控件有属性：pindex:'1000'
		var rownum = vbar.initialConfig.rownum;
		var rowstr = vbar.initialConfig.rowstr;
		var rows = rowstr.split(',');
		if (rownum != rows.length) {
			JxHint.alert(jx.rpt.text6);//'行数与行序号字符数不一致！'
			return;
		}
		//记录参数行数
		tbar.initialConfig.rownum = rownum;
		
		var mys = [];
		vbar.items.each(function(item){
			if (!item.initialConfig) return;
			var s = item.initialConfig.pindex.substr(0,1);//取第1个字符作为序号
			var index = rowstr.indexOf(s)/2;//计算是第n行
			
			var its = mys[index];
			if (!its) {
				its = [];
				mys[index] = its;
			}
			its[its.length] = item;//添加参数
		}); 
		
		//添加统计参数容器对象
		var qryCt = tbar.insert(0, {
            xtype:'container',
			cls:'tool-query x-small-editor',
			height:48,
			width:300
        });
		
		var cfgFn = function(its) {
			return {
				name:JxUtil.newId()+'_qv',//选择窗口控件使用
				xtype:'container',
				layout:'hbox',
				border:false,
				height:38,
				layoutConfig: {
					padding:'1',
					align:'middle'
				},
				defaults:{margins:'0 0 0 5'},
				items:its
			};
		};
		for (var i = 0; i < rownum; i++) {
			var cfg = cfgFn(mys[i]);
			qryCt.add(cfg);
		}
		
		var h = 38*rownum+10;
		qryCt.setHeight(h);
		qryCt.setWidth(tbar.getWidth()-5);
		qryCt.doLayout();
		tbar.setHeight(h+34);
		tbar.ownerCt.doLayout();
	},
	
	//执行统计
	exeStat: function(nodeid, tbar, config) {
		var self = this;
		var ct = tbar.ownerCt;
		//取表格对象
		var grid = ct.findByType('grid')[0];
		
		var params = '';
		var novalid = false;
		
		//执行外部扩展的统计前事件
		if (config.beforeStat) {
			if (config.beforeStat(grid, config) === false) return;
		}
		
		var addparam = function(item){
			if (item.isXType('field')) {
				if (item.isValid() == false) {
					novalid = true;
					return false;
				}
				var val = item.getValue();
				val = Ext.isDate(val) ? val.dateFormat('Y-m-d H:i:s') : val;
				params += '&' + item.getName() + '=' + encodeURIComponent(val);
			}
			return true;
		};
		//处理多行统计参数
		if (tbar.initialConfig.rownum > 0) {
			var items = tbar.items.get(0).items;
			items.each(function(xitem){
				xitem.items.each(function(item){
					if (!addparam(item)) return false;
				});
				if (novalid) return false;
			});
		} else {
			//取工具栏中的参数值与有效性
			tbar.items.each(function(item){
				if (!addparam(item)) return false;
			});
		}
		
		if (novalid) {
			JxHint.alert(jx.event.datavalid);
			return;
		}
		
		//统计后加载数据
		var hdcall = function(data) {
			//如果有动态列，则需要重构表格对象
			if (data.cols && data.cols.length > 0) {
				ct.remove(grid, true);
				grid.destroy(); grid = null;
				grid = self.createGrid(data);
				ct.add(grid);
				ct.doLayout();
			}
			
			var cm = grid.getColumnModel();
			//显示所有隐藏的列
			for (var i = 0, len = cm.config.length; i < len; i++) {
				if (cm.isHidden(i) && !(cm.config[i].ishidden)) {
					cm.setHidden(i, false);
				}
			}
			
			//如果有需要动态隐藏的列[field1, field2...]
			if (data.delcols) {
				var cols = data.delcols;
				for (var i = 0, n = cols.length; i < n; i++) {
					var index = cm.getIndexById(cols[i]);
					if (index > -1) {
						cm.setHidden(index, true);
					}
				}
			}
			
			var store = grid.getStore();
			//分页显示统计数据
			if (config.pagebar) {
				Jxstar.startNo = 0;
				if (!store.proxy) {
					var url = Jxstar.path + '/commonAction.do?has_page=1&appid=jxstar&user_id='+Jxstar.session['user_id'];
					store.proxy = new Ext.data.HttpProxy({
						method: 'POST',
						url: url,
						listeners: {beforeload: function(a, p){
							a.conn.url = url + '&' + grid.stat_param;//分页与刷新取最新的参数
							return true;
						},
						exception: function(a, b, c, d, e, f){
							store.removeAll();
							e.srcdesc = url;
							JxUtil.errorResponse(e);
						}}
					});
				}
			}
			store.loadData({data:data});
			
			//执行外部扩展的统计事件
			if (config.afterStat) {
				config.afterStat(grid, config);
			}
		};
		
		//扩展外部统计参数
		if (typeof config.extParam == 'string') {
			params += config.extParam;
		} else if (typeof config.extParam == 'function') {
			params += config.extParam(grid);
		}
		
		//发送后台请求
		if (config.statParam) {//取外部参数
			params = config.statParam + params;
		} else {
			params = 'funid=sysevent&pagetype=grid&eventcode=totalexe&appid=jxstar&rpt_funid=' + nodeid + params;
			//保存分页前的统计参数
			if (config.pagebar) {
				grid.stat_param = params;
				var bbar = grid.getBottomToolbar();
				params += '&has_page=1&start=0&limit='+bbar.pageSize;		
			}
		}
		
		Request.postRequest(params, hdcall,{timeout:60*1000*5});
	},
	
	/**
	 * private 构建表格列信息
	 * 如果列定义中含有: drillparam 参数，表示需要数据钻取，用蓝色下划线表示
	 * 隐藏字段要往后面放，否则分组标题会显示不正确
	 **/
	createColumns: function(cols) {
		var columns = [], self = this, cnt = 0;
		//添加行选控件
		var rn = new Ext.grid.RowNumberer({
			renderer : function(v, p, record, rowIndex){
				if(this.rowspan){
					p.cellAttr = 'rowspan="'+this.rowspan+'"';
				}
				var str = record.get(cols[0].col_code);//合计
				var s = jx.util.total;
				if (s && s.indexOf(str) == 0) {
					return '';
				}
				return rowIndex+1+Jxstar.startNo;
			}
		});

		columns[cnt++] = rn;
		
		var hcols = [];
		for (var i = 0; i < cols.length; i++) {
			var code = cols[i].col_code;
			var format = cols[i].format;
			
			var col = {header:cols[i].display, id:code, dataIndex:code, width:cols[i].col_width, sortable:cols[i].sortable};
			if (format == 'int' || format.indexOf('number') >= 0 || format.indexOf('money') >= 0) {
				col.align = 'right';
			}
			if (cols[i].drillparam) {
				col.drillparam = cols[i].drillparam;
			}
			var cr = cols[i].renderer;
			if (cr) {
				if (typeof cr == 'string') {
					col.renderer = window.eval("("+cr+")");
				}
			} else {
				self.setRenderer(format, col);
			}
			if (cols[i].hidden) {
				col.hidden = true;
				col.ishidden = true;
				hcols[hcols.length] = col;
			} else {
				columns[cnt++] = col;
			}
		}
		
		//添加隐藏的字段
		if (hcols.length > 0) {
			columns = columns.concat(hcols);
		}
		
		return columns;
	},
	
	//private 给报表参数赋缺省值
	setToolDefault: function(tbar) {
		var fnv = function(item){
			if (item.isXType('field')) {
				var defaultval = item.defaultval;
				if (typeof defaultval == 'string' && defaultval.indexOf('fun_') == 0) {
					var val = eval('JxDefault.' + defaultval.split('fun_')[1]);
					item.setValue(val);
				}
			}
		};
		//取工具栏中的参数
		if (tbar.initialConfig.rownum > 1) {
			var items = tbar.items.get(0).items;
			items.each(function(xitem){
				xitem.items.each(fnv);
			});
		} else {
			tbar.items.each(fnv);
		}
	},
	
	/** 
	 * grid event 'cellclick' define:
	 * 显示钻取数据明细表格，如果有多个统计数据区域，则每个统计数据区域都需要定义钻取规则；
	 * 注意：数据分类与横向分类中的“分类标示字段”必须填写，否则不能使用分类ID作为参数；
	 *       而且纵向分类中的类别ID字段也必须在字段明细表中定义，否则也会找不到分类值；
	 * options的参数有：
	 * fun_id:
	 * use_field:钻取数据的链接显示位置
	 * where_sql:显示where
	 * where_type:string;string...
	 * where_value:[param_name1];[param_name2]...
	 * xfield:
	 * yfield:
	 **/
	showDrill: function(myGrid, rowIndex, colIndex) {
		//合计行不做钻取
		var st = myGrid.getStore();
		if (st && st.getCount()-1 == rowIndex) {
			var record = st.getAt(rowIndex);
			var str = record.get(record.fields.get(0).name);
			var s = jx.util.total;
			if (s && s.indexOf(str) == 0) return;//合计
		}
		
		var cm = myGrid.getColumnModel();
		//根据当前点击的列，取到过滤条件对象
		var options = cm.config[colIndex].drillparam;
		if (!options) return;
		
		var areaId = st.getAt(rowIndex).get('x_area_id');
		//如果钻取参数是数组，则需要根据区域ID只取参数
		if (options instanceof Object && (areaId && areaId.length > 0)) {
			options = options[areaId];
		}
		var ct = myGrid.findParentBy(function(item){
			if (item.initialConfig.name == 'layout_total') return true;
		});
		
		//取得页面参数值
		var statParam = {};
		var addparam = function(item){
			if (item.isXType('field')) {
				var name = item.getName();
				var value = item.getValue();
				if (Ext.isDate(value)) value = value.format('Y-m-d');
				statParam[name] = value;
			}
		};
		var tbar = ct.getTopToolbar();
		//处理多行统计参数
		if (tbar.initialConfig.rownum > 0) {
			var items = tbar.items.get(0).items;
			items.each(function(xitem){
				xitem.items.each(addparam);
			});
		} else {
			//取工具栏中的参数值与有效性
			tbar.items.each(addparam);
		}
		
		//钻取统计报表，作为扩展参数用
		var extParam = [];
		//解析查询参数值，参数值来源有：工具栏中的页面参数、纵向分类ID、横向分类ID
		var values = [], where_value = '';
		if (!Ext.isEmpty(options.where_value)) {
			values = options.where_value.split(';');
			for (var i = 0, n = values.length; i < n; i++) {
				if (values[i].length > 2 && values[i].indexOf('[') >= 0 && values[i].indexOf(']') >= 0) {
					var one_value = null;
					//可能参数值是这种形式：%[name1]%;%[name2]%
					var val = values[i], param = '', lefted = false, rgExp = /\[\S+\]/g;
					var vals = val.split(rgExp);//IE中为空没有值，FF中为空会有值
					if (vals.length > 0) {
						if (vals.length == 1) {//在IE中可能会出现只有一边有值，则需要标记是在哪一边
							lefted = !(val.charAt(0) == '[')//说明值在右边
						}
						var matchs = val.match(rgExp);//返回的是数组
						val = matchs[0];
					}
					//处理参数值中的字段名
					param = val.substring(1, val.length-1);
					
					//取横向分类ID，根据当前点击的列，根据表格列模型数据找到分类ID值
					if (!Ext.isEmpty(options.xfield) && param == options.xfield) {
						var colid = cm.getColumnId(colIndex);
						if (colid != null && colid.length > 0) {
							var ids = colid.split('__');
							if (ids.length > 1) {
								one_value = ids[1];
								//如果是点击合计字段，则清空值
								if (one_value == 'sum') one_value = '';
							}
						}
					} 
					//从当前记录值中取
					if (one_value == null) { 
						var record = myGrid.getStore().getAt(rowIndex);
						if (record) {
							one_value = record.get(param);
						}
					}
					
					if (one_value == null) {
					//取工具栏中的统计参数值
						one_value = statParam[param];
					}
					if (one_value == null) {
						JxHint.alert(String.format(jx.print.nofindp, param));//'没有找到钻取数据的【{0}】参数值！'
						return;
					}
					if (vals.length == 2) {
						where_value += vals[0] + one_value + vals[1] + ';';
					} else if (vals.length == 1) {
						if (lefted) {
							where_value += vals[0] + one_value + ';';
						} else {
							where_value += one_value + vals[0] + ';';
						}
					} else {
						where_value += one_value + ';';
					}
					
					//构建参数的隐藏字段用
					val = values[i].replace(rgExp, one_value);
					vals = val.split('=');
					if (vals.length == 2) {
						extParam.push([vals[0], vals[1]]);
					}
				} else {
					where_value += values[i] + ';';
				}
			}
		}
		if (where_value.length > 0) {
			where_value = where_value.substring(0, where_value.length-1);
		}

		//过滤条件
		var where_sql = options.where_sql;
		var where_type = options.where_type;
		var where_value = where_value;
		//alert('where_sql=' + where_sql + ';where_type=' + where_type + ';where_value=' + where_value);
		//显示数据
		if (options.show_mode == 'win') {
			//通过弹出窗口方式打开
			var hdcall = function(grid) {
				JxUtil.delay(500, function(){
					Jxstar.loadData(grid, {where_sql:where_sql, where_value:where_value, where_type:where_type, query_type:'1'});
				});
			};

			//显示数据
			var define = Jxstar.findNode(options.fun_id);
			Jxstar.showData({
				filename: define.gridpage,
				title: define.nodetitle,
				pagetype: 'query',
				nodedefine: define,
				callback: hdcall
			});
		} else if (options.show_mode == 'stat') {//支持钻取到统计报表中
			//打开统计报表
			var totalParam = {
				//where_sql 作为扩展参数，格式要求为： &param1=xxxx&param2=xxxx
				afterPage:function(layout){
					var tbar = layout.getTopToolbar();
					if (extParam.length > 0) {
						for (var i = 0; i < extParam.length; i++) {
							tbar.add({xtype:'hidden', name:extParam[i][0], value:extParam[i][1]});
						}
					}
					var btn = tbar.find('iconCls', 'eb_stat')[0];
					if (btn) btn.handler();
				}
			};
			Jxstar.createNode(options.fun_id, totalParam);
		} else {
			//通过普通页面方式打开
			var pageParam = {pageType:'query', whereSql:where_sql, whereValue:where_value, whereType:where_type, isNotRight:true}; 
			Jxstar.createNode(options.fun_id, pageParam);
		}
	},
	
	//private 构建数据显示样式
	setRenderer: function(format, config) {
		if (format == 'text') return;
		
		if (format == 'int') {
			if (config.drillparam) {
				config.renderer = function(value, metaData, record, rowIndex, colIndex, store) {
					var fn = JxUtil.formatInt();
					if (store.getCount()-1 == rowIndex) {
						return fn(value);
					} else {
						return '<span class="x-ashow">' + fn(value) + '</span>';
					}
				}
			} else {
				config.renderer = JxUtil.formatInt();
			}
			return;
		} else if (format.indexOf('number') >= 0) {
			var n = 2;
			if (format.length > 6) n = format.charAt(6);
			if (config.drillparam) {
				config.renderer = function(value, metaData, record, rowIndex, colIndex, store) {
					var fn = JxUtil.formatNumber(n);
					if (store.getCount()-1 == rowIndex) {
						return fn(value);
					} else {
						return '<span class="x-ashow">' + fn(value) + '</span>';
					}
				}
			} else {
				config.renderer = JxUtil.formatNumber(n);
			}
			return;
		} else if (format.indexOf('money') >= 0) {
			var n = 2;
			if (format.length > 5) n = format.charAt(5);
			if (config.drillparam) {
				config.renderer = function(value, metaData, record, rowIndex, colIndex, store) {
					var fn = JxUtil.formatMoney(n);
					if (store.getCount()-1 == rowIndex) {
						return fn(value);
					} else {
						return '<span class="x-ashow">' + fn(value) + '</span>';
					}
				}
			} else {
				config.renderer = JxUtil.formatMoney(n);
			}
			return;
		}
		
		var str = 'Y-m-d';
		if (format == 'datetime') {
			str = 'Y-m-d H:i:s';
		} else if (format = 'datemin') {
			str = 'Y-m-d H:i';
		} else if (format = 'datemonth') {
			str = 'Y-m';
		} else if (format = 'date') {
			str = 'Y-m-d';
		} else if (format = 'dateyear') {
			str = 'Y';
		}
		if (format.indexOf('date') >= 0) {
			config.renderer = function(value) {
				return value ? value.format(str) : '';
			}
		}
	},
	
	//private 构建数据字段信息
	createFields: function(cols) {
		var fields = [], self = this;
		for (var i = 0; i < cols.length; i++) {
			var format = cols[i].format;
			var dataType = self.getDataType(format);
			
			fields[i] = {name:cols[i].col_code, type:dataType};
		}
		
		return fields;
	},
	
	//private 取数据类型
	getDataType: function(format) {
		if (format == 'text') {
			return 'string';
		}
		if (format.indexOf('number') > -1 || format.indexOf('money') > -1) {
			return 'float';
		}
		if (format.indexOf('date') > -1) {
			return 'date';
		}
		if (format == 'int') {
			return 'int';
		}
		return 'string';
	},
	
	//private 处理统计标题的多语言
	langTotal: function(config, toolbar) {
		var reportId = config.reportId;
		var reportType = config.reportType;
		//处理查询标题的多语言
		toolbar.items.each(function(item){
			if (item.getXType() == 'tbtext') {
				var key = item.getItemId();
				var text = item.initialConfig.text;
				text = JxLang.otherText('totaltitle', 'param__'+reportId+'__'+key, text);
				item.setText(text);
			}
		});
		//处理字段标题的多语言
		var cols = config.cols;
		for (var i = 0; i < cols.length; i++) {
			var key = cols[i].col_code;
			var text = cols[i].display;
			cols[i].display = JxLang.otherText('totaltitle', 'field__'+reportId+'__'+key, text);
		}
		//处理分组标题
		var groups = config.groups;
		for (var i = 0; i < groups.length; i++) {
			var key = groups[i].areaIndex;
			var text = groups[i].header;
			groups[i].header = JxLang.otherText('totaltitle', 'area__'+reportId+'__'+key, text);
		}
	},
	
	//执行打印输出到模板
	outputXls: function(reportId, tbar) {
		if (Ext.isEmpty(reportId)) {
			JxHint.alert(jx.rpt.text2);//'没有找到报表定义ID，不能输出！'
			return false;
		}
		
		var tparams = '';
		//var tbar = grid.getTopToolbar();
		var ct = tbar.ownerCt;
		var grid = ct.findByType('grid')[0];
		//取工具栏中的参数
		tbar.items.each(function(item){
			if (item.isXType('field')) {
				var val = item.getValue();
				val = Ext.isDate(val) ? val.dateFormat('Y-m-d H:i:s') : val;
				tparams += '&' + item.getName() + '=' + val;
			}
		});
		
		//构建输出报表的参数
		var params = 'funid=rpt_list&printType=xls&appid=jxstar&reportId='+ reportId +'&user_id=' + Jxstar.session['user_id'] + tparams;
		this.postXls(grid, params);
	},
	
	//private 把值中的特殊字符转义
	escapeString: function(str){
		//if(Ext.isDate(str)) return str;
		var val = str + "" ;
		
		if(val.indexOf(",")!=-1){
			val = val.replace(/,/g,"&#8218;");
		}
		if(val.indexOf("\"")!=-1){
			val = val.replace(/\"/g,"&#34;");
		}
		if(val.indexOf("'")!=-1){
			val = val.replace(/\'/g,"&#39;");
		}
		if(val.indexOf("/")!=-1){
			val = val.replace(/\//g,"&#47;");
		}
		if(val.indexOf("\\")!=-1){
			val = val.replace(/\\/g,"&#92;");
		}

		return val;
	},
	
	//private 发送post请求输出报表
	postXls: function(grid, params) {
		var self = this;
		var hiddens = self.createHidden(grid);
		if (hiddens == null || hiddens.length == 0) {
			JxHint.alert(jx.rpt.text3);//'没有找到报表字段信息，不能输出！'
			return false;
		}
		
		var fd = Ext.DomHelper.append(Ext.getBody(), {
					tag:'form', 
					method:'post', 
					id:'frmOutputTotalXls', 
					name:'frmOutputTotalXls',
					action:Jxstar.path + "/reportAction.do?" + params,
					target:'_blank',
					cls:'x-hidden',
					cn:hiddens
				}, true);
		fd.dom.submit();
		fd.remove();
		
	},
	
	//private 把数据值保存到隐藏字段中
	createHidden: function(grid) {
		var self = this;
		var hiddens = [];
		var store = grid.getStore();
		var cm = grid.getColumnModel();
		var rownum = store.getCount();//记录数
		var colnum = cm.getColumnCount();//字段个数
		var allfields = '';//记录所有字段名称
		
		var cnt = 0;//字段个数
		for (var i = 0; i < colnum; i++) {
			var name = cm.getDataIndex(i);
			if (name.length == 0) continue;
			
			allfields += name + ',';
			hiddens[cnt++] = {tag:'input',name:name,id:name,type:'hidden'};
		}
		//把字段名称也传到后台
		if (allfields.length > 1) {
			allfields = allfields.substring(0 , allfields.length-1);
			hiddens[cnt++] = {tag:'input',name:'allfields',id:'allfields',value:allfields,type:'hidden'};
		} else {
			return null;
		}
		
		var colval = '';
		for (var i = 0; i < hiddens.length-1; i++) {
			for (var r = 0; r < rownum; r++) {
				var val = store.getAt(r).get(hiddens[i].name);
				if (Ext.isEmpty(val)) val = '';
				val = Ext.isDate(val) ? val.dateFormat('Y-m-d H:i:s') : val;
				colval += self.escapeString(val) + ',';
			}
			//添加结束标志，处理值为空的问题
			colval += 'end';
			hiddens[i].value = colval; 
			var len = colval.split(",").length;
			colval = '';
		}
		/*
		for (var i = 0; i < hiddens.length-1; i++) {
			console.log('name='+hiddens[i].name);
			console.log('value='+hiddens[i].value);
		}*/
		console.log('hiddens.columns.length='+hiddens.length);
		
		return hiddens;
	}
	
	});//Ext.apply

})();