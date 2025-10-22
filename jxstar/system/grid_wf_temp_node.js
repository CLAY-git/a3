Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Datawftmps = Jxstar.findComboData('wftmps');
	var Datanodebf = Jxstar.findComboData('nodebf');

	var cols = [
	{col:{header:'序号', width:52, sortable:true}, field:{name:'wf_temp_node__tmp_index',type:'int'}},
	{col:{header:'节点名称', width:163, sortable:true}, field:{name:'wf_temp_node__node_title',type:'string'}},
	{col:{header:'状态', width:100, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datawftmps
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datawftmps[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datawftmps.length; i++) {
				if (Datawftmps[i][0] == value)
					return Datawftmps[i][1];
			}
		}}, field:{name:'wf_temp_node__node_state',type:'string'}},
	{col:{header:'备注', width:43, sortable:true, colindex:10000, hidden:true}, field:{name:'wf_temp_node__tmp_desc',type:'string'}},
	{col:{header:'过程ID', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'wf_temp_node__process_id',type:'string'}},
	{col:{header:'任务实例ID', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'wf_temp_node__task_id',type:'string'}},
	{col:{header:'过程实例ID', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'wf_temp_node__instance_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'wf_temp_node__tmp_nodeid',type:'string'}},
	{col:{header:'数据ID', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'wf_temp_node__data_id',type:'string'}},
	{col:{header:'功能ID', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'wf_temp_node__fun_id',type:'string'}},
	{col:{header:'前节点', width:68, sortable:true, hidden:true}, field:{name:'wf_temp_node__pre_node',type:'string'}},
	{col:{header:'节点ID', width:70, sortable:true}, field:{name:'wf_temp_node__node_id',type:'string'}},
	{col:{header:'后节点', width:67, sortable:true, hidden:true}, field:{name:'wf_temp_node__next_node',type:'string'}},
	{col:{header:'并发节点?', width:100, sortable:true, hidden:true, align:'center',
		editable:false,
		editor:new Ext.form.RadioGroup({
			editable:false,
			items:JxUtil.getGroupData('nodebf')
		}),
		renderer:function(value) {
			return JxUtil.getGroupText(value, 'nodebf');
		}}, field:{name:'wf_temp_node__agree_num',type:'string'}},
	{col:{header:'节点类型', width:100, sortable:true, hidden:true}, field:{name:'wf_temp_node__node_type',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '0',
		isedit: '0',
		isshow: '1',
		funid: 'wf_temp_node'
	};
	
	config.param.selectModel = 'nocheck';
	config.param.hidePageTool = true;
	config.param.noRowNum = true;

	//修改审批人	
    JxUtil.showTmpUser = function(dataId){
        var define = Jxstar.findNode('wf_temp_user');
        var hdcall = function(page) {
            Jxstar.loadSubData(page, dataId);
            
            page.on('destroy', function(){
            	var pgrid = JxUtil.tmpNodeGrid;
                if (pgrid) pgrid.getStore().reload();
            });
        };

        Jxstar.showData({
            filename: define.gridpage,
            pagetype: 'subgrid',
            title: define.nodetitle, 
            callback: hdcall
        });
    };
	//添加节点
    JxUtil.addTmpUser = function(dataId){
        var define = Jxstar.findNode('wf_temp_node');
        var fpage = null;
        //加载Form数据
        var hdcall = function(page) {
            fpage = page;
            page.formNode.event.create();
            page.getForm().findField('wf_temp_node__data_id').osetValue(dataId);
            
            page.on('destroy', function(){
            	var pgrid = JxUtil.tmpNodeGrid;
                if (pgrid) pgrid.getStore().reload();
            });
        };

        var cfg = {
            height: 500,
            filename: define.formpage,
            pagetype: 'form',
            title: '添加节点', 
            callback: hdcall,
            wincfg: {
                buttons: [{
                    text:jx.base.ok,
                    handler:function(){
                        var win = fpage.findParentByType('window');
						var tmpid = fpage.getForm().findField('wf_temp_node__tmp_nodeid').getValue();
                        //确定时判断是否有选择审批人，并且取审批人的职务保存到节点名称中
                        if (tmpid.length > 0) {
							var params = 'funid=wf_temp_node&eventcode=sname&keyid='+tmpid;
							Request.postRequest(params, function(){win.close();});
                        } else {
                            alert('没有添加审批人！');
                        }
                    }
                },{
                    text:jx.base.cancel,
                    handler:function(){
                        var win = fpage.findParentByType('window');
                        var tmpid = fpage.getForm().findField('wf_temp_node__tmp_nodeid').getValue();
                        //取消时删除添加的记录
                        if (tmpid.length > 0) {
							var params = 'funid=wf_temp_node&eventcode=delete&keyid='+tmpid;
							Request.postRequest(params, function(){win.close();});
                        } else {
                            win.close();
                        }
                    }
                }]
            }
        };

        Jxstar.showData(cfg);
    };
	//删除节点
    JxUtil.delTmpUser = function(dataId){
        var define = Jxstar.findNode('wf_temp_node');
        
        var hdcall = function() {
			//取选择记录的主键值
			var params = 'funid=wf_temp_node&eventcode=delete&keyid='+dataId;

			//删除后要处理的内容
			var endcall = function(data) {
				var pgrid = JxUtil.tmpNodeGrid;
                if (pgrid) pgrid.getStore().reload();
			};

			//发送请求
			Request.postRequest(params, endcall);
		};
		//确定删除选择的记录吗？
		Ext.Msg.confirm(jx.base.hint, jx.event.delyes, function(btn) {
			if (btn == 'yes') hdcall();
		});
    };

	//把聚合标记添加节点序号中
	cols[0].col.renderer = function(value, metaData, record) {
        var desc = record.get('wf_temp_node__tmp_desc');
        if (desc.length > 0) value = desc+value;
		return value;
	};
    cols[0].col.align = 'right';
    
	cols[cols.length] = {col:
		{header:jx.exp.text5, width:180, align:'center',//'审批人'
			renderer: function(value, metaData, record) {
				return value||'';
			}
		}, field:{name:'wf_temp_node__tmp_user',type:'string'}
	};
	cols[cols.length] = {col:
		{header:jx.exp.text6, width:280, align:'center',//'操作'
			renderer: function(value, metaData, record) {
                var nstate = record.get('wf_temp_node__node_state');
				var nodeid = record.get('wf_temp_node__node_id');
				var isedit = JxUtil._isEditNode(nodeid);
                if (JxUtil.isTmpEdit && nstate == '0' && isedit) {
					var dataId = record.get('wf_temp_node__tmp_nodeid');
					var html = '<button onclick=\'JxUtil.showTmpUser("'+ dataId +'")\'>'+jx.exp.text7+'</button>';
                   
                    var ret = (JxUtil._isAddNode() && nstate == '0' && (!JxUtil._isWfpExe || (JxUtil._isWfpExe && JxUtil.isTmpAddx)));
                    if (ret) {
                        html += '<button onclick=\'JxUtil.addTmpUser("'+ dataId +'")\'>添加节点</button>';
                    	html += '<button onclick=\'JxUtil.delTmpUser("'+ dataId +'")\'>删除节点</button>';
                    }
                        
					return html;//修改审批人
                } else {
                    return '';
                }
			}
		}
	};


	config.initpage = function(gridNode){
		var grid = gridNode.page;
        JxUtil.tmpNodeGrid = grid;
        
        //审批中是否可以修改审批人，如果流程没有启动则不判断
        JxUtil.isTmpEdit = false;
        var isTmpEdit = function(state){
            //表示流程没有启动
            if (state == '0') return true;
            
			//取扩展参数：来源功能审批中是否可以修改审批人
        	var wfexeuser = JxUtil.processAttr(grid.tmpFunId, 'wfexeuser', '0');
            return (wfexeuser == '1');
        };
                        
        JxUtil._isWfpExe = false;//流程是否开始执行
        JxUtil.isTmpAddx = false;
        var isTmpAddx = function(){
			//取扩展参数：来源功能审批中是否可以增减节点
        	var isaddx = JxUtil.processAttr(grid.tmpFunId, 'wfaddnodex', '0');
            return (isaddx == '1');
        };
		
		//是否流程扩展属性中设置了当前节点不可修改审批人
		JxUtil._isEditNode = function(nodeid){
			var ids = JxUtil.processAttr(grid.tmpFunId, 'wfeditnon', '');
			if (!ids || ids.length == 0) return true;
			
			ids = ','+ids+',';
			var tid = ','+nodeid+',';
            //console.log('------ids='+ids+'; tid='+tid);
			//如果存在说明被标记为不可修改审批人
			if (ids.indexOf(tid) >= 0) return false;
			
			return true;
		};
		//是否可以增减节点
		JxUtil._isAddNode = function(nodeid){
			var isadd = JxUtil.processAttr(grid.tmpFunId, 'wfaddnode', '0');
			return (isadd == '1');
		};
        
        grid.on('beforedestroy', function(){
            JxUtil.tmpNodeGrid = null;
            delete JxUtil.tmpNodeGrid;
            
            var chkPage = grid.srcChkPage;
            if (chkPage) {
            	chkPage.isTmpExe = null;
            	delete chkPage.isTmpExe;
            }
        });
        
        var showtmp = function(st){
            if (!grid.el) return;
            
            var funId = grid.tmpFunId;
            var dataId = grid.tmpDataId;
            //设置请求的参数
            var params = 'funid=wf_temp_node&eventcode=tmpshow&check_funid='+funId+'&data_id='+dataId;

            var endcall = function(data) {
				if (Ext.isEmpty(data)) return;
                
                for (var i = 0; i < st.getCount(); i++) {
                    var record = st.getAt(i);
                    var tnodeid = record.get('wf_temp_node__tmp_nodeid');
                   
                    var us = [];
                    var users = data[tnodeid]; 
                    if (users && users.length > 0) {
                        users = users.substring(0, users.length-1);
                        us = users.split('&');
                    }
                    //var td = grid.getView().getCell(i,13);
                    
                    var nstate = '0';
                    var uls = '<ul style="width:180px;" >';
                    for (var j = 0; j < us.length; j++) {
                        var names = us[j].split(';');
                        uls += '<li style="margin:0 5px 0 5px;float:left;" dataid="'+ names[1] +'"><a class="x-ashow">'+ names[0] +'</a></li>';
                        
                        if (names.length > 2 && names[2]) {
                            nstate = names[2];
                        	record.set('wf_temp_node__node_state', nstate);
                            if (!JxUtil._isWfpExe && nstate > '0') {
                                JxUtil._isWfpExe = true;//表示流程开始执行了
                            }
                        }
                    }
                    uls += '</ul>';
					//td.innerHTML = uls;
                    record.set('wf_temp_node__tmp_user', uls);
                    
                    //根据第一条记录的状态判断
                    if (i == 0) {
                        JxUtil.isTmpEdit = isTmpEdit(nstate);
                   		JxUtil.isTmpAddx = isTmpAddx();
                    }
                    
                    record.commit();
                    
                    var sindex = grid.getColumnModel().findColumnIndex('wf_temp_node__node_state');
                    
                    var cst = grid.getView().getCell(i, sindex).style;
                    if (nstate == '1') {
                        cst.color = '#FFFFFF';
                        cst.backgroundColor = '#FF9900';
                    } else if (nstate == '3') {
                        cst.color = '#FFFFFF';
                        cst.backgroundColor = '#009900';
                    } else if (nstate == '4') {
                        cst.color = '#FFFFFF';
                        cst.backgroundColor = '#008B8B';
                    } else {
                        cst.color = '#FFFFFF';
                        cst.backgroundColor = '#6FB3E0';
                    }
                }
                
            };

            //发送请求
            Request.postRequest(params, endcall);
        };

		grid.getStore().on('load', showtmp);
	};

	config.eventcfg = {
        //重新生成审批人
		tmpNode: function(){
            var self = this;
            var funId =  self.grid.tmpFunId;
            var dataId = self.grid.tmpDataId;
            
            var hdcall = function(){
                var params = 'funid=wf_temp_node&eventcode=tmpnode&isredo=1&check_funid='+ funId +'&keyid='+ dataId;
                var endcall = function(data) {
                    self.grid.getStore().reload();
                };
                Request.dataRequest(params, endcall);
            };
            
            Ext.Msg.confirm(jx.base.hint, jx.exp.text8, function(btn) {//'确定重新生成审批人吗？'
				if (btn == 'yes') hdcall();
			});
        },
        
        //继续提交
        tmpAudit: function(){
            var self = this;
            var funId =  self.grid.tmpFunId;
            var dataId = self.grid.tmpDataId;
            var chkPage = self.grid.srcChkPage
            if (!chkPage) {
                JxHint.alert(jx.exp.text9);//'没找到来源页面对象！'
                return;
            }
            
            var endcall = function(data) {
                if (chkPage.isXType('form')) {
                    var fevent = chkPage.formNode.event;
                    fevent.baseAudit(fevent.audit1, 'audit');
                } else if (chkPage.isXType('grid')) {
                    var gevent = chkPage.gridNode.event;
                    gevent.baseAudit(gevent.audit1, 'audit', true);
                } else {
					var hint = String.format(jx.exp.text10, chkPage.getXType());
                    JxHint.alert(hint);//'来源页面对象类型【{0}】不支持！'
                    return;
                }
            };
            
            var params = 'funid=wf_temp_node&eventcode=tmpaudit&check_funid='+ funId +'&keyid='+ dataId;
            Request.dataRequest(params, endcall);
        }
    }
		
	return new Jxstar.GridNode(config);
}