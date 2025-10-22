Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Datayesno = Jxstar.findComboData('yesno');
	var Datashelf_unit = Jxstar.findComboData('shelf_unit');

	var cols = [
	{col:{header:'*货品编码', width:154, sortable:true, editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.ComboBox({
			maxLength:100, name:'fyj_pur_back_det__fyj_product_code', 
			editable:true, hcss:'color:#0077FF;', allowBlank:false,
			triggerClass:'x-form-search-trigger', 
			listeners:{afterrender: function(combo) {
				JxSelect.initCombo('fyj_pur_back_det', combo, 'node_fyj_pur_back_det_editgrid');
			}}
		})}, field:{name:'fyj_pur_back_det__fyj_product_code',type:'string'}},
	{col:{header:'*货品名称', width:177, sortable:true, editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.ComboBox({
			maxLength:150, name:'fyj_pur_back_det__fyj_product_name', 
			editable:true, hcss:'color:#0077FF;', allowBlank:false,
			triggerClass:'x-form-search-trigger', 
			listeners:{afterrender: function(combo) {
				JxSelect.initCombo('fyj_pur_back_det', combo, 'node_fyj_pur_back_det_editgrid');
			}}
		})}, field:{name:'fyj_pur_back_det__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:169, sortable:true}, field:{name:'fyj_pur_back_det__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:153, sortable:true}, field:{name:'fyj_pur_back_det__fyj_product_type',type:'string'}},
	{col:{header:'*单位', width:54, sortable:true, editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.TriggerField({
			maxLength:50,
			editable:false, allowBlank:false,
			triggerClass:'x-form-search-trigger', 
			onTriggerClick: function() {
				var selcfg = {"pageType":"combogrid", "nodeId":"fyj_base_product_unit_det", "layoutPage":"", "sourceField":"fyj_base_product_unit_det.fyj_type_unit;", "targetField":"fyj_pur_back_det.fyj_unit;", "whereSql":"fyj_base_product_unit_det.fyj_product_id = ?", "whereValue":"[fyj_pur_back_det__fyj_product_id]", "whereType":"string", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_pur_back_det.fyj_unit"};
				JxSelect.createSelectWin(selcfg, this, 'node_fyj_pur_back_det_editgrid');
			}
		})}, field:{name:'fyj_pur_back_det__fyj_unit',type:'string'}},
	{col:{header:'订单号', width:141, sortable:true}, field:{name:'fyj_pur_back_det__fyj_order_code',type:'string'}},
	{col:{header:'仓库可用量', width:84, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_order_house_use_store__fyj_out_use_num',type:'float'}},
	{col:{header:'*退货数量', width:88, sortable:true, defaultval:'0', align:'right',
		editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.NumberField({
			maxLength:22, allowBlank:false
		}),renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_pur_back_det__fyj_back_num',type:'float'}},
	{col:{header:'*单价', width:82, sortable:true, defaultval:'0', align:'right',
		editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.NumberField({
			maxLength:22, allowBlank:false
		}),renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_pur_back_det__fyj_price',type:'float'}},
	{col:{header:'退货金额', width:84, sortable:true, defaultval:'0', align:'right',
		editable:false,
		editor:new Ext.form.NumberField({
			maxLength:22
		}),renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_pur_back_det__fyj_money',type:'float'}},
	{col:{header:'库位编码', width:177, sortable:true, hidden:true}, field:{name:'fyj_pur_back_det__fyj_location_code',type:'string'}},
	{col:{header:'批号', width:118, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.ComboBox({
			maxLength:50, name:'fyj_pur_back_det__fyj_batch_code', 
			editable:true, hcss:'color:#2E6DA4;',
			triggerClass:'x-form-search-trigger', 
			listeners:{afterrender: function(combo) {
				JxSelect.initCombo('fyj_pur_back_det', combo, 'node_fyj_pur_back_det_editgrid');
			}}
		})}, field:{name:'fyj_pur_back_det__fyj_batch_code',type:'string'}},
	{col:{header:'库位名称', width:116, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TriggerField({
			maxLength:50,
			editable:false,
			triggerClass:'x-form-search-trigger', 
			onTriggerClick: function() {
				var selcfg = {"pageType":"combogrid", "nodeId":"fyj_sel_store_location", "layoutPage":"", "sourceField":"fyj_store_location.fyj_location_id;fyj_location_name;fyj_location_code;fyj_batch_code;fyj_product_date;fyj_invalid_date", "targetField":"fyj_pur_back_det.fyj_location_id;fyj_location_name;fyj_location_code;fyj_batch_code;fyj_product_date;fyj_invalid_date", "whereSql":"fyj_store_location.fyj_house_id = ? and fyj_store_location.fyj_product_id = ?  and fyj_store_location.fyj_use_num > 0", "whereValue":"{fyj_pur_back__fyj_house_id};[fyj_pur_back_det__fyj_product_id]", "whereType":"string;string", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_pur_back_det.fyj_location_name"};
				JxSelect.createSelectWin(selcfg, this, 'node_fyj_pur_back_det_editgrid');
			}
		})}, field:{name:'fyj_pur_back_det__fyj_location_name',type:'string'}},
	{col:{header:'批号管理', width:120, sortable:true, hidden:true, align:'center',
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
		}}, field:{name:'fyj_pur_back_det__fyj_use_batch',type:'string'}},
	{col:{header:'序列号管理', width:124, sortable:true, hidden:true, align:'center',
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
		}}, field:{name:'fyj_pur_back_det__fyj_use_sn',type:'string'}},
	{col:{header:'保质期提醒', width:118, sortable:true, hidden:true, align:'center',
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
		}}, field:{name:'fyj_pur_back_det__fyj_use_shelf',type:'string'}},
	{col:{header:'保质期', width:132, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatInt()}, field:{name:'fyj_pur_back_det__fyj_shelf_life',type:'int'}},
	{col:{header:'保质期单位', width:84, sortable:true, hidden:true, align:'center',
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
		}}, field:{name:'fyj_pur_back_det__fyj_shelf_unit',type:'string'}},
	{col:{header:'生产日期', width:157, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_pur_back_det__fyj_product_date',type:'date'}},
	{col:{header:'失效日期', width:152, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_pur_back_det__fyj_invalid_date',type:'date'}},
	{col:{header:'是否对账', width:85, sortable:true, hidden:true, defaultval:'0', align:'center',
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
		}}, field:{name:'fyj_pur_back_det__fyj_is_account',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_pur_back_det__fyj_product_id',type:'string'}},
	{col:{header:'采购入库明细id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_pur_back_det__fyj_in_det_id',type:'string'}},
	{col:{header:'退货单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_pur_back_det__fyj_back_id',type:'string'}},
	{col:{header:'采购入库单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_pur_back_det__fyj_in_id',type:'string'}},
	{col:{header:'采购订单明细id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_pur_back_det__fyj_order_det_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_pur_back_det__fyj_det_id',type:'string'}},
	{col:{header:'采购订单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_pur_back_det__fyj_order_id',type:'string'}},
	{col:{header:'库位id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_pur_back_det__fyj_location_id',type:'string'}},
	{col:{header:'是否从订单导入', width:100, sortable:true, hidden:true, defaultval:'1'}, field:{name:'fyj_pur_back_det__is_order_imp',type:'string'}},
	{col:{header:'库存单位数量', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_pur_back_det__fyj_num_store',type:'float'}},
	{col:{header:'库存单位', width:100, sortable:true, hidden:true}, field:{name:'fyj_pur_back_det__fyj_store_unit',type:'string'}},
	{col:{header:'批号选择', width:100, sortable:true, hidden:true}, field:{name:'fyj_pur_back_det__fyj_batch_select',type:'string'}},
	{col:{header:'未核销金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_pur_back_det__fyj_not_money',type:'float'}},
	{col:{header:'已核销金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_pur_back_det__fyj_yet_money',type:'float'}},
	{col:{header:'备注', width:265, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:200
		})}, field:{name:'fyj_pur_back_det__fyj_det_memo',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '1',
		isshow: '1',
		funid: 'fyj_pur_back_det'
	};
	
	config.param.substat = true;

	config.initpage = function (gridNode) {
    var grid = gridNode.page;
    var event = gridNode.event;
    //表格编辑后事件
    grid.on('afteredit', function (e) {
        if (e.field == 'fyj_pur_back_det__fyj_back_num' || e.field == 'fyj_pur_back_det__fyj_price' || e.field == 'fyj_pur_back_det__fyj_product_code' || e.field == 'fyj_pur_back_det__fyj_product_name') {
            var fyj_back_num = e.record.get('fyj_pur_back_det__fyj_back_num'); //退货数量
            var fyj_price = e.record.get('fyj_pur_back_det__fyj_price'); //单价
            if (!fyj_back_num || fyj_back_num.length <= 0 || parseFloat(fyj_back_num) < 0) {
                e.record.set('fyj_pur_back_det__fyj_back_num', '0');
                fyj_back_num = e.record.get('fyj_pur_back_det__fyj_back_num'); //采购数量
            }
            if (!fyj_price || fyj_price.length <= 0 || parseFloat(fyj_price) < 0) {
                e.record.set('fyj_pur_back_det__fyj_price', '0');
                fyj_price = e.record.get('fyj_pur_back_det__fyj_price'); //采购数量
            }
            e.record.set('fyj_pur_back_det__fyj_money', parseFloat(fyj_back_num) * parseFloat(fyj_price));
        }
        if (e.field == 'fyj_pur_back_det__fyj_product_date') {
            var fyj_shelf_life = e.record.get('fyj_pur_back_det__fyj_shelf_life');
            var fyj_shelf_unit = e.record.get('fyj_pur_back_det__fyj_shelf_unit');
            var fyj_product_date = e.record.get('fyj_pur_back_det__fyj_product_date');
            var date = new Date(fyj_product_date.toDateString());
            var a = date.setDate(date.getDate());
            if (fyj_shelf_unit == '1') {
                var date_year = date.setFullYear(parseInt(date.getFullYear()) + parseInt(fyj_shelf_life));
                var date_new = new Date(date_year);
                e.record.set('fyj_pur_back_det__fyj_invalid_date', date_new);
            }
            if (fyj_shelf_unit == '2') {
                var date_month = date.setMonth((parseInt(date.getMonth()) + parseInt(fyj_shelf_life)));
                var date_new = new Date(date_month);
                e.record.set('fyj_pur_back_det__fyj_invalid_date', date_new);
            }
            if (fyj_shelf_unit == '3') {
                var date_day = date.setDate(parseInt(date.getDate()) + parseInt(fyj_shelf_life));
                var date_new = new Date(date_day);
                e.record.set('fyj_pur_back_det__fyj_invalid_date', date_new);
            }
        }
        if (e.field == 'fyj_pur_back_det__fyj_batch_code') {
            var fyj_batch_code = e.record.get('fyj_pur_back_det__fyj_batch_code');
            var fyj_product_id = e.record.get('fyj_pur_back_det__fyj_product_id');
            if (fyj_product_id == null || fyj_product_id.length <= 0) {
                e.record.set('fyj_pur_back_det__fyj_batch_code', '');
                JxHint.alert(jx.project.tip18); //请选择货品
                return false;
            } else {
                var params = "funid=app_ws&eventcode=getBatchInfo&product_id=" + fyj_product_id + "&batch_code=" + fyj_batch_code;
                var hdcall = function (data) {
                    if (data.is_exist == '1') {
                        e.record.set('fyj_pur_back_det__fyj_product_date', data.fyj_product_date);
                        e.record.set('fyj_pur_back_det__fyj_invalid_date', data.fyj_invalid_date);
                        e.record.set('fyj_pur_back_det__fyj_batch_select', '1');
                    } else {
                        e.record.set('fyj_pur_back_det__fyj_batch_select', '0');
                    }
                }
                Request.postRequest(params, hdcall);
            }
        }
    });
    grid.on('beforeedit', function (e) {
        var fyj_use_batch = e.record.get('fyj_pur_back_det__fyj_use_batch');
        var fyj_use_shelf = e.record.get('fyj_pur_back_det__fyj_use_shelf');
        var is_order_imp = e.record.get('fyj_pur_back_det__is_order_imp');
        if (e.field == 'fyj_pur_back_det__fyj_batch_code') {
            if (fyj_use_batch == '0') {
                return false;
            }
        }

        if (e.field == 'fyj_pur_back_det__fyj_shelf_life') {
            if (fyj_use_shelf == '0') {
                return false;
            }
        }

        if (e.field == 'fyj_pur_back_det__fyj_shelf_unit') {
            if (fyj_use_shelf == '0') {
                return false;
            }
        }

        if (e.field == 'fyj_pur_back_det__fyj_product_date') {
            if (fyj_use_shelf == '0') {
                return false;
            }
        }

        if (e.field == 'fyj_pur_back_det__fyj_invalid_date') {
            if (fyj_use_shelf == '0') {
                return false;
            }
        }

        if (e.field == 'fyj_pur_back_det__fyj_unit') {
            if (is_order_imp == '0') {
                return false;
            }
        }
    });
};
config.eventcfg = {
    dataImportParam: function (srcNodeId) {
        var options = {
            whereSql: ' 1=1',
            whereValue: '',
            whereType: ''
        };
        var pform = JxUtil.getParentForm(this.grid);
        if (srcNodeId == 'fyj_pur_in_det_imp') {
            var fyj_supplier_id = pform.get('fyj_pur_back__fyj_supplier_id');
            options = {
                whereSql: 'fyj_pur_in.fyj_supplier_id = ?',
                whereValue: fyj_supplier_id,
                whereType: 'string',
            };
        } else if (srcNodeId == 'fyj_pur_order_det_qry') {
            var fyj_supplier_id = pform.get('fyj_pur_back__fyj_supplier_id');
            options = {
                whereSql: 'v_fyj_pur_order_det.fyj_supplier_id = ?',
                whereValue: fyj_supplier_id,
                whereType: 'string',
            };
        } else if (srcNodeId == 'v_house_use_store') {
            var fyj_house_id = pform.get('fyj_pur_back__fyj_house_id');
            options = {
                whereSql: "v_house_use_store.fyj_not_store = '1' or (v_house_use_store.fyj_house_id = ? and v_house_use_store.fyj_is_plan = '0' and ifnull(v_house_use_store.fyj_is_pur,'0') ='1' and v_house_use_store.fyj_use_num > 0)",
                whereValue: fyj_house_id,
                whereType: 'string',
            };
        }

        return options;
    },
    //查看条码
    show_code: function () {
        var self = this;
        var event = self.grid.gridNode.event;
        var records = this.grid.getSelectionModel().getSelections();
        if (!JxUtil.selectone(records))
            return;
        var src_id = records[0].get("fyj_pur_back_det__fyj_det_id");
        var product_id = records[0].get('fyj_pur_back_det__fyj_product_id');
        var location_id = records[0].get('fyj_pur_back_det__fyj_location_id');
        var batch_code = records[0].get('fyj_pur_back_det__fyj_batch_code');
        var fyj_use_sn = records[0].get('fyj_pur_back_det__fyj_use_sn');

        if (fyj_use_sn != '1') {
            JxHint.alert(jx.project.tip20); //此货品没有开启序列号管理，无序列号查看
            return false;
        }
        var pform = JxUtil.getParentForm(this.grid);
        var auditing = pform.get('fyj_pur_back__fyj_auditing');
        var back_id = pform.get('fyj_pur_back__fyj_back_id');
        var house_id = pform.get('fyj_pur_back__fyj_house_id');
        window.main_id = back_id;
        window.auditing = auditing;
        window.src_id = src_id;
        window.product_id = product_id;
        window.location_id = location_id;
        window.house_id = house_id;
        window.batch_code = batch_code;
        window.grid = self.grid;
        window.fun_id = "fyj_pur_back_det";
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
        var define = Jxstar.findNode('fyj_order_sn_back');
        Jxstar.showData({
            filename: define.gridpage, //define.layout
            title: define.nodetitle,
            pagetype: 'editgrid',
            nodedefine: define,
            callback: hdcall
        });
    },
    getBatchLocation: function () {
        var self = this;
        var grid = self.grid;
        var store = grid.getStore();
        var mrow = store.getModifiedRecords();
        if (mrow.length > 0) {
            //记录已被修改，是否需要先保存？
            if (confirm(jx.event.saveyes)) {
                this.editSave();
                return false;
            } else {
                store.rejectChanges();
            }
        }
        var pform = JxUtil.getParentForm(this.grid);
        var fyj_house_id = pform.get('fyj_pur_back__fyj_house_id');
        var fkey_id = grid.fkValue;
        var fkey_name = grid.fkName.split("__")[1];
        var arr = grid.pkName.split("__");
        var key_name = arr[1];
        var table_name = arr[0];
        var params = "funid=app_ws&eventcode=orderupbatch&fyj_house_id=" + fyj_house_id + "&table_name=" + table_name + "&fkey_name=" + fkey_name + "&fkey_id=" + fkey_id + "&key_name=" + key_name;
        var hdcall = function () {
            store.reload();
        }
        Request.postRequest(params, hdcall);
    },
    startSound: function (data) {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records))
            return;
        var params = 'funid=app_ws&eventcode=pcSoundControl&table_name=fyj_pur_back_det&key_name=fyj_det_id&location_name=fyj_location_id&control_type=1';
        for (var i = 0; i < records.length; i++) {
            params += '&keyIds=' + records[i].get('fyj_pur_back_det__fyj_det_id');
        }
        Request.postRequest(params, null);
    },
    stopSound: function (data) {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records))
            return;
        var params = 'funid=app_ws&eventcode=pcSoundControl&table_name=fyj_pur_back_det&key_name=fyj_det_id&location_name=fyj_location_id&control_type=2';
        for (var i = 0; i < records.length; i++) {
            params += '&keyIds=' + records[i].get('fyj_pur_back_det__fyj_det_id');
        }
        Request.postRequest(params, null);
    }
}

var storeNumrenderTask = function (val, metaData, record) {
    var fyj_order_id = record.get('fyj_pur_back_det__fyj_order_id');
    var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
    var html = '<a href="#" style=\'color:#0080FF;\' ' + chgcolor + ' onclick="JxUtil.showOrder( \'1\',\'' + fyj_order_id + '\')">' + val + '</a>';
    return html;
};

for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'fyj_pur_back_det__fyj_order_code') {
        cols[i].col.renderer = storeNumrenderTask;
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
        var mainForm = JxUtil.getParentForm(node.page, true);

        var afScan = function () {
            mainForm = JxUtil.getParentForm(node.page);
            keyid = node.page.fkValue;
            var auditing = mainForm.get('fyj_pur_back__fyj_auditing');
            if (auditing == '1' || auditing == '3') {
                alert(jx.project.tip21); //单据已提交，不能执行
                return;
            }
            var params = 'funid=fyj_pur_back_det&eventcode=pcScan&pagetype=editgrid&barcode=' + code + '&keyid=' + keyid;
            var endcall = function (data) {
                node.page.getStore().reload();
                code.focus();
            };
            //发送请求
            Request.postRequest(params, endcall);
        }
        var in_id = node.page.fkValue;
        if (!in_id || in_id.length <= 0 || in_id == '-nodata-') {
            mainForm.formNode.event.save(afScan);
        } else {
            afScan()
        }

    };
    tbar.initialConfig.name = 'jxsta21421412422_tool';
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
		
	return new Jxstar.GridNode(config);
}