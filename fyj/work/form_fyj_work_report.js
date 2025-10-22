Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};
	
	var Dataaudit = Jxstar.findComboData('audit');
	var items = [{
		border:false,
		layout:'form',
		autoHeight:true,
		cls:'x-form-main',
		items:[{
			anchor:'100%',
			border:false,
			layout:'column',
			baseCls:'xf-panel',
			iconCls:'x-tool-toggle', 
			title:'生产信息',
			collapsible:false,
			collapsed:false,
			autoHeight:true,
			items:[{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'trigger', fieldLabel:'生产单号', name:'fyj_work_report__fyj_work_code',
						anchor:'100%', triggerClass:'x-form-search-trigger',
						maxLength:50, allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', editable:true,
						onTriggerClick: function() {
							if (this.menu == null) {
								var selcfg = {"pageType":"combogrid", "nodeId":"fyj_sel_work_order", "layoutPage":"", "sourceField":"fyj_work_order.fyj_work_code", "targetField":"fyj_work_report.fyj_work_code", "whereSql":"fyj_work_order.fyj_pick_state in ('2','3')", "whereValue":"", "whereType":"", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"0","queryField":"","likeType":"all","fieldName":"fyj_work_report.fyj_work_code"};
								this.menu = Jxstar.createComboMenu(this);
								JxSelect.createComboGrid(selcfg, this.menu, 'node_fyj_work_report_form');
							}
							this.menu.show(this.el);
						}},
					{xtype:'numberfield', fieldLabel:'报工数量', name:'fyj_work_report__fyj_report_num', allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', anchor:'100%', maxLength:22}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'trigger', fieldLabel:'工序名称', name:'fyj_work_report__fyj_process_name',
						anchor:'100%', triggerClass:'x-form-search-trigger',
						maxLength:50, allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', editable:false,
						onTriggerClick: function() {
							var selcfg = {"pageType":"combogrid", "nodeId":"fyj_work_order_process", "layoutPage":"", "sourceField":"fyj_work_order_process.fyj_process_code;fyj_process_name;fyj_det_id", "targetField":"fyj_work_report.fyj_process_code;fyj_process_name;fyj_process_id", "whereSql":"fyj_work_order_process.fyj_not_num  - fyj_work_order_process.fyj_quality_num > 0 and fyj_work_order_process.fyj_work_id = ?", "whereValue":"{fyj_work_report__fyj_work_id}", "whereType":"string", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_work_report.fyj_process_name"};
							JxSelect.createSelectWin(selcfg, this, 'node_fyj_work_report_form');
						}},
					{xtype:'trigger', fieldLabel:'报工人', name:'fyj_work_report__fyj_sales_user', defaultval:'fun_getEmployeeName()',
						anchor:'100%', triggerClass:'x-form-search-trigger',
						maxLength:70, allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', editable:false,
						onTriggerClick: function() {
							var selcfg = {"pageType":"combogrid", "nodeId":"fyj_base_employee", "layoutPage":"/public/layout/layout_tree.js", "sourceField":"fyj_base_employee.fyj_employee_id;fyj_base_employee.fyj_employee_name", "targetField":"fyj_work_report.fyj_sales_userid;fyj_sales_user;", "whereSql":"fyj_base_employee.fyj_auditing in ('1','3') and fyj_base_employee.fyj_is_out = '1'", "whereValue":"", "whereType":"", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_work_report.fyj_sales_user"};
							JxSelect.createSelectWin(selcfg, this, 'node_fyj_work_report_form');
						}}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'numberfield', fieldLabel:'未报工数', name:'fyj_work_report__fyj_not_num', readOnly:true, anchor:'100%', maxLength:22},
					{xtype:'hidden', fieldLabel:'报工人id', name:'fyj_work_report__fyj_sales_userid', defaultval:'fun_getEmployeeId()', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'工序id', name:'fyj_work_report__fyj_process_id', anchor:'100%'}
				]
			}
			]
		},{
			anchor:'100%',
			border:false,
			layout:'column',
			baseCls:'xf-panel',
			iconCls:'x-tool-toggle', 
			title:'基础信息',
			collapsible:false,
			collapsed:false,
			autoHeight:true,
			items:[{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'combo', fieldLabel:'状态', name:'fyj_work_report__fyj_auditing',
						anchor:'100%', readOnly:true, editable:false,
						store: new Ext.data.SimpleStore({
							fields:['value','text'],
							data: Dataaudit
						}),
						emptyText: jx.star.select,
						mode: 'local',
						triggerAction: 'all',
						valueField: 'value',
						displayField: 'text',
						value: Dataaudit[0][0]},
					{xtype:'datefield', fieldLabel:'编辑日期', name:'fyj_work_report__fyj_edit_date', defaultval:'fun_getToday()', format:'Y-m-d', allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', anchor:'100%'},
					{xtype:'datefield', fieldLabel:'修改时间', name:'fyj_work_report__fyj_modify_date', format:'Y-m-d', anchor:'100%', readOnly:true}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'报工单号', name:'fyj_work_report__fyj_report_code', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'textfield', fieldLabel:'编辑部门', name:'fyj_work_report__fyj_edit_dept', defaultval:'fun_getDeptName()', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'hidden', fieldLabel:'提交日期', name:'fyj_work_report__fyj_audit_date', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'编辑人', name:'fyj_work_report__fyj_edit_user', defaultval:'fun_getUserName()', readOnly:true, anchor:'100%', maxLength:70},
					{xtype:'textfield', fieldLabel:'修改人', name:'fyj_work_report__fyj_modify_user', readOnly:true, anchor:'100%', maxLength:70},
					{xtype:'hidden', fieldLabel:'提交前日期', name:'fyj_work_report__fyj_before_audit_date', anchor:'100%'}
				]
			}
			]
		},{
			anchor:'100%',
			border:false,
			layout:'column',
			baseCls:'xf-panel',
			iconCls:'x-tool-toggle', 
			title:'货品信息',
			collapsible:false,
			collapsed:false,
			autoHeight:true,
			items:[{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'货品编码', name:'fyj_work_report__fyj_product_code', readOnly:true, anchor:'100%', maxLength:100},
					{xtype:'textfield', fieldLabel:'规格', name:'fyj_work_report__fyj_product_type', readOnly:true, anchor:'100%', maxLength:100},
					{xtype:'hidden', fieldLabel:'订单明细id', name:'fyj_work_report__fyj_order_det_id', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'货品名称', name:'fyj_work_report__fyj_product_name', readOnly:true, anchor:'100%', maxLength:150},
					{xtype:'textfield', fieldLabel:'单位', name:'fyj_work_report__fyj_unit', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'hidden', fieldLabel:'工序编码', name:'fyj_work_report__fyj_process_code', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'主键', name:'fyj_work_report__fyj_report_id', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'型号', name:'fyj_work_report__fyj_product_size', readOnly:true, anchor:'100%', maxLength:100},
					{xtype:'hidden', fieldLabel:'编辑部门id', name:'fyj_work_report__fyj_edit_deptid', defaultval:'fun_getDeptId()', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'订单id', name:'fyj_work_report__fyj_order_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'客户id', name:'fyj_work_report__fyj_customer_id', anchor:'100%'}
				]
			}
			]
		},{
			anchor:'100%',
			border:false,
			layout:'column',
			baseCls:'xf-panel',
			iconCls:'x-tool-toggle', 
			title:'订单信息',
			collapsible:true,
			collapsed:true,
			autoHeight:true,
			items:[{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'订单号', name:'fyj_work_report__fyj_order_code', readOnly:true, anchor:'100%', maxLength:200},
					{xtype:'textfield', fieldLabel:'客户订单号', name:'fyj_work_report__fyj_customer_order', readOnly:true, anchor:'100%', maxLength:400},
					{xtype:'numberfield', fieldLabel:'生产数量', name:'fyj_work_report__fyj_work_num', readOnly:true, anchor:'100%', maxLength:22}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'客户名称', name:'fyj_work_report__fyj_customer_name', readOnly:true, anchor:'100%', maxLength:400},
					{xtype:'numberfield', fieldLabel:'订单数量', name:'fyj_work_report__fyj_order_num', readOnly:true, anchor:'100%', maxLength:22},
					{xtype:'hidden', fieldLabel:'货品id', name:'fyj_work_report__fyj_product_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'生产工单id', name:'fyj_work_report__fyj_work_id', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'客户编码', name:'fyj_work_report__fyj_customer_code', readOnly:true, anchor:'100%', maxLength:200},
					{xtype:'datefield', fieldLabel:'预计交货日期', name:'fyj_work_report__fyj_delivery_date', format:'Y-m-d', anchor:'100%', readOnly:true},
					{xtype:'hidden', fieldLabel:'编辑人id', name:'fyj_work_report__fyj_edit_userid', defaultval:'fun_getUserId()', anchor:'100%'}
				]
			}
			]
		}]
	}];
	
	config.param = {
		items: items,
		funid: 'fyj_work_report'
	};

	config.param.formWidth = '100%';

	config.initpage = function (formNode) {
    var form = formNode.page.getForm();
    var event = formNode.event;
    var page = formNode.page;
    var barcode = form.findField('fyj_work_report__fyj_work_code');
    var fyj_process_name = form.findField('fyj_work_report__fyj_process_name');
    barcode.on('change', function (event) {
        var v_barcode = barcode.getValue();
        if (v_barcode && v_barcode.length > 0) {
            var params = 'funid=fyj_work_report&barcode=' + v_barcode + '&&pagetype=form&eventcode=getInfo';
            var endcall = function (data) {
                console.log(data);
                form.findField('fyj_work_report__fyj_work_code').setValue(data.fyj_work_code);
                form.findField('fyj_work_report__fyj_order_code').setValue(data.fyj_order_code);
                form.findField('fyj_work_report__fyj_customer_name').setValue(data.fyj_customer_name);
                form.findField('fyj_work_report__fyj_customer_code').setValue(data.fyj_customer_code);
                form.findField('fyj_work_report__fyj_delivery_date').setValue(data.fyj_delivery_date);
                form.findField('fyj_work_report__fyj_customer_order').setValue(data.fyj_customer_order);
                form.findField('fyj_work_report__fyj_product_code').setValue(data.fyj_product_code);
                form.findField('fyj_work_report__fyj_product_name').setValue(data.fyj_product_name);
                form.findField('fyj_work_report__fyj_product_size').setValue(data.fyj_product_size);
                form.findField('fyj_work_report__fyj_product_type').setValue(data.fyj_product_type);
                form.findField('fyj_work_report__fyj_order_num').setValue(data.fyj_order_num);
                form.findField('fyj_work_report__fyj_unit').setValue(data.fyj_unit);
                form.findField('fyj_work_report__fyj_work_num').setValue(data.fyj_work_num);
                form.findField('fyj_work_report__fyj_report_num').setValue(data.fyj_not_num);
                form.findField('fyj_work_report__fyj_process_code').setValue(data.fyj_process_code);
                form.findField('fyj_work_report__fyj_process_name').setValue(data.fyj_process_name);
                form.findField('fyj_work_report__fyj_not_num').setValue(data.fyj_not_num);
                form.findField('fyj_work_report__fyj_order_det_id').setValue(data.fyj_order_det_id);
                form.findField('fyj_work_report__fyj_customer_id').setValue(data.fyj_customer_id);
                form.findField('fyj_work_report__fyj_product_id').setValue(data.fyj_product_id);
                form.findField('fyj_work_report__fyj_order_id').setValue(data.fyj_order_id);
                form.findField('fyj_work_report__fyj_process_id').setValue(data.fyj_det_id);
                form.findField('fyj_work_report__fyj_work_id').setValue(data.fyj_work_id);
            }
            var errorcall = function (data) {
                JxHint.alert(data.message);
                JxUtil.focusFirst(page);
            }
            Request.postRequest(params, endcall, {
                errorcall: errorcall
            });
        }

    });

    fyj_process_name.on('change', function (event) {
        var v_fyj_process_name = fyj_process_name.getValue();
        if (v_fyj_process_name && v_fyj_process_name.length > 0) {
            JxUtil.delay(100, function () {
                var fyj_process_id = form.findField('fyj_work_report__fyj_process_id').getValue();
                var params = "funid=app_ws&eventcode=getProcessNotNum&fyj_process_id=" + fyj_process_id;
                var endcall = function (data) {
                    form.findField('fyj_work_report__fyj_not_num').setValue(parseFloat(data.fyj_not_num));
                    form.findField('fyj_work_report__fyj_report_num').setValue(parseFloat(data.fyj_not_num));
                }
                Request.postRequest(params, endcall);
            });

        }

    });

    event.on('initother', function (event) {
        JxUtil.delay(500, function () {
            var mainTab = Jxstar.sysMainTab;
            var curPage = mainTab.getComponent('fun_fyj_work_report').getComponent(0);

            JxUtil.focusFirst(page);
        });
    });

    event.on('afteraudit', function (event, data) {
        event.refresh();
        var grid = form.myGrid;
        if (grid != null) {
            grid.getStore().reload();
        }
    });
};
	
	return new Jxstar.FormNode(config);
}