Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Datayesno = Jxstar.findComboData('yesno');
	var Datashelf_unit = Jxstar.findComboData('shelf_unit');

	var cols = [
	{col:{header:'*货品编码', width:142, sortable:true, editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.ComboBox({
			maxLength:100, name:'fyj_pur_in_det__fyj_product_code', 
			editable:true, hcss:'color:#0077FF;', allowBlank:false,
			triggerClass:'x-form-search-trigger', 
			listeners:{afterrender: function(combo) {
				JxSelect.initCombo('fyj_pur_in_det', combo, 'node_fyj_pur_in_det_editgrid');
			}}
		})}, field:{name:'fyj_pur_in_det__fyj_product_code',type:'string'}},
	{col:{header:'*货品名称', width:134, sortable:true, editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.ComboBox({
			maxLength:150, name:'fyj_pur_in_det__fyj_product_name', 
			editable:true, hcss:'color:#0077FF;', allowBlank:false,
			triggerClass:'x-form-search-trigger', 
			listeners:{afterrender: function(combo) {
				JxSelect.initCombo('fyj_pur_in_det', combo, 'node_fyj_pur_in_det_editgrid');
			}}
		})}, field:{name:'fyj_pur_in_det__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:177, sortable:true}, field:{name:'fyj_pur_in_det__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:175, sortable:true}, field:{name:'fyj_pur_in_det__fyj_product_type',type:'string'}},
	{col:{header:'*单位', width:105, sortable:true, editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.TriggerField({
			maxLength:50,
			editable:false, allowBlank:false,
			triggerClass:'x-form-search-trigger', 
			onTriggerClick: function() {
				var selcfg = {"pageType":"combogrid", "nodeId":"fyj_base_product_unit_det", "layoutPage":"", "sourceField":"fyj_base_product_unit_det.fyj_type_unit;", "targetField":"fyj_pur_in_det.fyj_unit;", "whereSql":"fyj_base_product_unit_det.fyj_product_id = ?", "whereValue":"[fyj_pur_in_det__fyj_product_id]", "whereType":"string", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_pur_in_det.fyj_unit"};
				JxSelect.createSelectWin(selcfg, this, 'node_fyj_pur_in_det_editgrid');
			}
		})}, field:{name:'fyj_pur_in_det__fyj_unit',type:'string'}},
	{col:{header:'订单号', width:145, sortable:true}, field:{name:'fyj_pur_in_det__fyj_order_code',type:'string'}},
	{col:{header:'仓库可用量', width:88, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_order_house_use_store__fyj_out_use_num',type:'float'}},
	{col:{header:'*入库数量', width:89, sortable:true, defaultval:'0', align:'right',
		editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.NumberField({
			maxLength:22, allowBlank:false
		}),renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_pur_in_det__fyj_in_num',type:'float'}},
	{col:{header:'*单价', width:84, sortable:true, defaultval:'0', align:'right',
		editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.NumberField({
			maxLength:22, allowBlank:false
		}),renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_pur_in_det__fyj_price',type:'float'}},
	{col:{header:'入库金额', width:107, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_pur_in_det__fyj_money',type:'float'}},
	{col:{header:'入库库位编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_pur_in_det__fyj_location_code',type:'string'}},
	{col:{header:'批号', width:118, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.ComboBox({
			maxLength:50, name:'fyj_pur_in_det__fyj_batch_code', 
			editable:true, hcss:'color:#2E6DA4;',
			triggerClass:'x-form-search-trigger', 
			listeners:{afterrender: function(combo) {
				JxSelect.initCombo('fyj_pur_in_det', combo, 'node_fyj_pur_in_det_editgrid');
			}}
		})}, field:{name:'fyj_pur_in_det__fyj_batch_code',type:'string'}},
	{col:{header:'入库库位', width:100, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TriggerField({
			maxLength:50,
			editable:false,
			triggerClass:'x-form-search-trigger', 
			onTriggerClick: function() {
				var selcfg = {"pageType":"combogrid", "nodeId":"fyj_base_house", "layoutPage":"/public/layout/layout_tree.js", "sourceField":"fyj_base_house.fyj_house_id;fyj_house_name;fyj_house_code;", "targetField":"fyj_pur_in_det.fyj_location_id;fyj_pur_in_det.fyj_location_name;fyj_pur_in_det.fyj_location_code;", "whereSql":"fyj_base_house.fyj_house_type in ('1','2') and fyj_base_house.fyj_house_id like concat (?,'%')", "whereValue":"{fyj_pur_in__fyj_house_id}", "whereType":"string", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_pur_in_det.fyj_location_name"};
				JxSelect.createSelectWin(selcfg, this, 'node_fyj_pur_in_det_editgrid');
			}
		})}, field:{name:'fyj_pur_in_det__fyj_location_name',type:'string'}},
	{col:{header:'批号管理', width:68, sortable:true, hidden:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datayesno
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datayesno[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datayesno.length; i++) {
				if (Datayesno[i][0] == value)
					return Datayesno[i][1];
			}
		}}, field:{name:'fyj_pur_in_det__fyj_use_batch',type:'string'}},
	{col:{header:'序列号管理', width:82, sortable:true, hidden:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datayesno
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datayesno[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datayesno.length; i++) {
				if (Datayesno[i][0] == value)
					return Datayesno[i][1];
			}
		}}, field:{name:'fyj_pur_in_det__fyj_use_sn',type:'string'}},
	{col:{header:'保质期提醒', width:78, sortable:true, hidden:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datayesno
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datayesno[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datayesno.length; i++) {
				if (Datayesno[i][0] == value)
					return Datayesno[i][1];
			}
		}}, field:{name:'fyj_pur_in_det__fyj_use_shelf',type:'string'}},
	{col:{header:'保质期', width:60, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatInt()}, field:{name:'fyj_pur_in_det__fyj_shelf_life',type:'int'}},
	{col:{header:'保质期单位', width:81, sortable:true, hidden:true, align:'center',
		editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datashelf_unit
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datashelf_unit[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datashelf_unit.length; i++) {
				if (Datashelf_unit[i][0] == value)
					return Datashelf_unit[i][1];
			}
		}}, field:{name:'fyj_pur_in_det__fyj_shelf_unit',type:'string'}},
	{col:{header:'生产日期', width:109, sortable:true, align:'center',
		editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.DateField({
			format: 'Y-m-d',
			minValue: '1900-01-01'
		}),
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_pur_in_det__fyj_product_date',type:'date'}},
	{col:{header:'失效日期', width:134, sortable:true, align:'center',
		editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.DateField({
			format: 'Y-m-d',
			minValue: '1900-01-01'
		}),
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_pur_in_det__fyj_invalid_date',type:'date'}},
	{col:{header:'质检入库数量', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_pur_in_det__fyj_quality_num',type:'float'}},
	{col:{header:'质检单号', width:162, sortable:true, hidden:true}, field:{name:'fyj_pur_in_det__fyj_quality_code',type:'string'}},
	{col:{header:'是否对账', width:100, sortable:true, hidden:true, defaultval:'0'}, field:{name:'fyj_pur_in_det__fyj_is_account',type:'string'}},
	{col:{header:'入库单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_pur_in_det__fyj_in_id',type:'string'}},
	{col:{header:'入库库位id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_pur_in_det__fyj_location_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_pur_in_det__fyj_det_id',type:'string'}},
	{col:{header:'采购明细id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_pur_in_det__fyj_order_det_id',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_pur_in_det__fyj_product_id',type:'string'}},
	{col:{header:'采购订单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_pur_in_det__fyj_order_id',type:'string'}},
	{col:{header:'是否从采购订单导入', width:100, sortable:true, hidden:true, defaultval:'1', align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datayesno
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datayesno[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datayesno.length; i++) {
				if (Datayesno[i][0] == value)
					return Datayesno[i][1];
			}
		}}, field:{name:'fyj_pur_in_det__is_order_imp',type:'string'}},
	{col:{header:'库存单位数量', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_pur_in_det__fyj_num_store',type:'float'}},
	{col:{header:'库存单位', width:100, sortable:true, hidden:true}, field:{name:'fyj_pur_in_det__fyj_store_unit',type:'string'}},
	{col:{header:'批号选择', width:100, sortable:true, hidden:true}, field:{name:'fyj_pur_in_det__fyj_batch_select',type:'string'}},
	{col:{header:'质检入库金额', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_pur_in_det__fyj_quality_money',type:'float'}},
	{col:{header:'质检单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_pur_in_det__fyj_quality_id',type:'string'}},
	{col:{header:'是否采购入库检验', width:100, sortable:true, hidden:true}, field:{name:'fyj_pur_in_det__fyj_pur_check',type:'string'}},
	{col:{header:'不计库存', width:100, sortable:true, hidden:true}, field:{name:'fyj_pur_in_det__fyj_not_store',type:'string'}},
	{col:{header:'未核销金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_pur_in_det__fyj_not_money',type:'float'}},
	{col:{header:'已核销金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_pur_in_det__fyj_yet_money',type:'float'}},
	{col:{header:'备注', width:182, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:200
		})}, field:{name:'fyj_pur_in_det__fyj_det_memo',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '1',
		isshow: '1',
		funid: 'fyj_pur_in_det'
	};
	
	config.param.substat = true;

	config.initpage = function (gridNode) {
    var grid = gridNode.page;
    var event = gridNode.event;
    //表格编辑后事件
    grid.on('afteredit', function (e) {
        if (e.field == 'fyj_pur_in_det__fyj_in_num' || e.field == 'fyj_pur_in_det__fyj_price' || e.field == 'fyj_pur_in_det__fyj_product_code' || e.field == 'fyj_pur_in_det__fyj_product_name') {
            var fyj_in_num = e.record.get('fyj_pur_in_det__fyj_in_num'); //入库数量
            var fyj_price = e.record.get('fyj_pur_in_det__fyj_price'); //单价
			if (!fyj_in_num || fyj_in_num.length <= 0||parseFloat(fyj_in_num) <= 0) {
				e.record.set('fyj_pur_in_det__fyj_in_num', '0');
				fyj_in_num = e.record.get('fyj_pur_in_det__fyj_in_num'); //采购数量
			}
			if (!fyj_price || fyj_price.length <= 0||parseFloat(fyj_price) <= 0) {
				e.record.set('fyj_pur_in_det__fyj_price', '0');
				fyj_price = e.record.get('fyj_pur_in_det__fyj_price'); //采购数量
			}
			e.record.set('fyj_pur_in_det__fyj_money', parseFloat(fyj_in_num) * parseFloat(fyj_price));
        }
        if (e.field == 'fyj_pur_in_det__fyj_product_date') {
            var fyj_shelf_life = e.record.get('fyj_pur_in_det__fyj_shelf_life');
            var fyj_shelf_unit = e.record.get('fyj_pur_in_det__fyj_shelf_unit');
            var fyj_product_date = e.record.get('fyj_pur_in_det__fyj_product_date');
            var date = new Date(fyj_product_date.toDateString());
            var a = date.setDate(date.getDate());
            if (fyj_shelf_unit == '1') {
                var date_year = date.setFullYear(parseInt(date.getFullYear()) + parseInt(fyj_shelf_life));
                var date_new = new Date(date_year);
                e.record.set('fyj_pur_in_det__fyj_invalid_date', date_new);
            }
            if (fyj_shelf_unit == '2') {
                var date_month = date.setMonth((parseInt(date.getMonth()) + parseInt(fyj_shelf_life)));
                var date_new = new Date(date_month);
                e.record.set('fyj_pur_in_det__fyj_invalid_date', date_new);
            }
            if (fyj_shelf_unit == '3') {
                var date_day = date.setDate(parseInt(date.getDate()) + parseInt(fyj_shelf_life));
                var date_new = new Date(date_day);
                e.record.set('fyj_pur_in_det__fyj_invalid_date', date_new);
            }
        }
        if (e.field == 'fyj_pur_in_det__fyj_batch_code') {
            var fyj_batch_code = e.record.get('fyj_pur_in_det__fyj_batch_code');
            var fyj_product_id = e.record.get('fyj_pur_in_det__fyj_product_id');
            if (fyj_product_id == null || fyj_product_id.length <= 0) {
                e.record.set('fyj_pur_in_det__fyj_batch_code', '');
                JxHint.alert(jx.project.tip18); //请选择货品
                return false;
            } else {
                var params = "funid=app_ws&eventcode=getBatchInfo&product_id=" + fyj_product_id + "&batch_code=" + fyj_batch_code;
                var hdcall = function (data) {
                    if (data.is_exist == '1') {
                        e.record.set('fyj_pur_in_det__fyj_product_date', data.fyj_product_date);
                        e.record.set('fyj_pur_in_det__fyj_invalid_date', data.fyj_invalid_date);
                        e.record.set('fyj_pur_in_det__fyj_batch_select', '1');
                    } else {
                        e.record.set('fyj_pur_in_det__fyj_batch_select', '0');
                    }
                }
                Request.postRequest(params, hdcall);
            }
        }
    });

    grid.on('beforeedit', function (e) {
        //JxHint.alert("入库数量填写有误");
        var fyj_use_batch = e.record.get('fyj_pur_in_det__fyj_use_batch');
        var fyj_use_shelf = e.record.get('fyj_pur_in_det__fyj_use_shelf');
        var is_order_imp = e.record.get('fyj_pur_in_det__is_order_imp');
        if (e.field == 'fyj_pur_in_det__fyj_batch_code') {
            if (fyj_use_batch == '0') {
                return false;
            }
        }
        if (e.field == 'fyj_pur_in_det__fyj_product_code') {
            if (is_order_imp == '0') {
                return false;
            }
        }
        if (e.field == 'fyj_pur_in_det__fyj_shelf_life') {
            if (fyj_use_shelf == '0') {
                return false;
            }
        }

        if (e.field == 'fyj_pur_in_det__fyj_shelf_unit') {
            if (fyj_use_shelf == '0') {
                return false;
            }
        }

        if (e.field == 'fyj_pur_in_det__fyj_product_date') {
            if (fyj_use_shelf == '0') {
                return false;
            }
            var fyj_batch_select = e.record.get('fyj_pur_in_det__fyj_batch_select');
            if (fyj_batch_select == '1') {
                return false;
            }
        }

        if (e.field == 'fyj_pur_in_det__fyj_invalid_date') {
            if (fyj_use_shelf == '0') {
                return false;
            }
            var fyj_batch_select = e.record.get('fyj_pur_in_det__fyj_batch_select');
            if (fyj_batch_select == '1') {
                return false;
            }
        }

        if (e.field == 'fyj_pur_in_det__fyj_unit') {
            if (is_order_imp == '0') {
                return false;
            }
        }
    });
};

config.eventcfg = {
    //生成序列号
    createCode: function () {
        var self = this;
        var event = self.grid.gridNode.event;
        var records = this.grid.getSelectionModel().getSelections();
        if (!JxUtil.selectone(records))
            return;
        var record = records[0];
        var fyj_det_id = record.get('fyj_pur_in_det__fyj_det_id');
        var fyj_use_sn = record.get('fyj_pur_in_det__fyj_use_sn');
        if (fyj_use_sn == '0') {
            JxHint.alert(jx.project.tip50); //此货品没有开启序列号管理，不需要生成序列号
            return false;
        }
        var fyj_in_num = record.get('fyj_pur_in_det__fyj_in_num');
        if (parseFloat(fyj_in_num) <= 0) {
            JxHint.alert(jx.project.tip19); //请填写出库数量
            return false;
        }
        var params = 'funid=fyj_pur_in_det&eventcode=createCode&fyj_det_id=' + fyj_det_id;
        var endcall = function () {
            self.grid.getStore().reload();
        }
        Request.postRequest(params, endcall);
    },
    dataImportParam: function (srcNodeId) {
        var options = {
            whereSql: ' 1=1',
            whereValue: '',
            whereType: ''
        };
        if (srcNodeId == 'fyj_pur_order_det_qry') {
            var pform = JxUtil.getParentForm(this.grid);
            var fyj_supplier_id = pform.get('fyj_pur_in__fyj_supplier_id');
            options = {
                whereSql: 'v_fyj_pur_order_det.fyj_supplier_id = ?',
                whereValue: fyj_supplier_id,
                whereType: 'string',
            };
        }
        return options;
    },
    //查看序列号
    showCode: function () {
        var self = this;
        var event = self.grid.gridNode.event;
        var records = this.grid.getSelectionModel().getSelections();
        if (!JxUtil.selectone(records))
            return;
        var record = records[0];
        var src_id = record.get('fyj_pur_in_det__fyj_det_id');
        var fyj_det_id = record.get('fyj_pur_in_det__fyj_det_id');
        var fyj_use_sn = record.get('fyj_pur_in_det__fyj_use_sn');
        if (fyj_use_sn == '0') {
            JxHint.alert(jx.project.tip20); //此货品没有开启序列号管理，无序列号查看
            return false;
        }
        var fyj_product_id = record.get('fyj_pur_in_det__fyj_product_id');
        var fyj_batch_code = record.get('fyj_pur_in_det__fyj_batch_code');
        var pform = JxUtil.getParentForm(this.grid);
        var fyj_auditing = pform.get('fyj_pur_in__fyj_auditing');
        var fyj_in_id = pform.get('fyj_pur_in__fyj_in_id');
        window.main_id = fyj_in_id;
        window.auditing = fyj_auditing;
        window.src_id = fyj_det_id;
        window.fyj_product_id = fyj_product_id;
        window.fyj_batch_code = fyj_batch_code;
        window.grid = self.grid;
        var where_sql = 'fyj_order_sn.fyj_src_det_id = ?';
        var where_type = 'string';
        var where_value = src_id;
        //加载数据
        var hdcall = function (grid) {
            //设置外键值与目标功能ID
            grid.destGrid = self.grid;
            //删除GRID的自定义参数
            grid.on('beforedestroy', function (gp) {
                gp.destSrcdetId = null;
                delete gp.destSrcdetId;
                gp.destSrcId = null;
                delete gp.destSrcId;
                gp.destGrid = null;
                delete gp.destGrid;
                gp = null;
                return true;
            });
            //显示数据
            JxUtil.delay(500, function () {
                grid.fkValue = src_id;
                Jxstar.loadData(grid, {
                    where_sql: where_sql,
                    where_value: where_value,
                    where_type: where_type
                });
            });
        };

        //打开&显示序列号
        var define = Jxstar.findNode('fyj_order_sn');
        Jxstar.showData({
            filename: define.gridpage, //define.layout
            title: define.nodetitle,
            pagetype: 'editgrid',
            nodedefine: define,
            callback: hdcall
        });
    }
}

config.toolext = function (node, tbar, extItems) {

    //查询数据
    var query = function (tbar, tnode) {

        var getValue = function (name) {
            var obj = tbar.find('name', name)[0];
            if (Ext.isEmpty(obj))
                return '';
            return obj.getValue();
        };

        var code = getValue('code');
        // 请求前清空
        tbar.find('name', 'code')[0].setValue('');
        if (!code || code.length <= 0) {
            return;
        }
        var mainForm = JxUtil.getParentForm(node.page);
        var auditing = mainForm.get('fyj_pur_in__fyj_auditing');
        if (auditing == '1' || auditing == '3') {
            alert(jx.project.tip21); //单据已提交，不能执行
            return;
        }
        var in_id = node.page.fkValue;
        var params = 'funid=fyj_pur_in_det&eventcode=pcScan&pagetype=editgrid&barcode=' + code + '&in_id=' + in_id;
        var endcall = function (data) {
            node.page.getStore().reload();
            code.focus();
        };
        //发送请求
        Request.postRequest(params, endcall);

    };
    tbar.initialConfig.name = 'jxstar111111_tool';
    var items = [{
            xtype: 'tbtext',
            text: jx.project.tip23
        }, {
            xtype: 'textfield',
            fieldLabel: jx.project.tip22,
            id: 'code',
            name: 'code',
            anchor: '94.5%',
            triggerClass: 'x-form-search-trigger',
            width: 180,
            maxLength: 5000,
            allowBlank: true,
            labelStyle: 'color:#0077FF;',
            editable: false,
            listeners: {
                specialkey: function (f, e) {
                    if (e.getKey() == e.ENTER) {
                        query(tbar, node);
                    }

                }
            }
        }
    ];

    for (var i = 0; i < items.length; i++) {
        tbar.insert(i, items[i]);
    }

};

var storeNumrenderTask = function (val, metaData, record) {
    var fyj_order_id = record.get('fyj_pur_in_det__fyj_order_id');
    var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
    var html = '<a href="#" style=\'color:#0080FF;\' ' + chgcolor + ' onclick="JxUtil.showOrder( \'1\',\'' + fyj_order_id + '\')">' + val + '</a>';
    return html;
};

for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'fyj_pur_in_det__fyj_order_code') {
        cols[i].col.renderer = storeNumrenderTask;
    }
}
		
	return new Jxstar.GridNode(config);
}