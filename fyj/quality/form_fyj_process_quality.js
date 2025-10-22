Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};
	
	var Dataaudit = Jxstar.findComboData('audit');
	var Datafyj_quality_result = Jxstar.findComboData('fyj_quality_result');
	var Datafyj_sentence_result = Jxstar.findComboData('fyj_sentence_result');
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
			title:'单据信息',
			collapsible:false,
			collapsed:false,
			autoHeight:true,
			items:[{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'combo', fieldLabel:'状态', name:'fyj_process_quality__fyj_auditing',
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
					{xtype:'datefield', fieldLabel:'编辑日期', name:'fyj_process_quality__fyj_edit_date', defaultval:'fun_getToday()', format:'Y-m-d', allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'订单id', name:'fyj_process_quality__fyj_order_id', anchor:'100%'},
					{xtype:'datefield', fieldLabel:'提交时间', name:'fyj_process_quality__fyj_before_audit_date', format:'Y-m-d H:i:s', anchor:'100%', readOnly:true},
					{xtype:'hidden', fieldLabel:'检验人id', name:'fyj_process_quality__fyj_sales_userid', defaultval:'fun_getEmployeeId()', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'订单明细id', name:'fyj_process_quality__fyj_order_det_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'编辑部门id', name:'fyj_process_quality__fyj_edit_deptid', defaultval:'fun_getDeptId()', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'工序编码', name:'fyj_process_quality__fyj_process_code', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'检验单号', name:'fyj_process_quality__fyj_quality_code', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'textfield', fieldLabel:'编辑部门', name:'fyj_process_quality__fyj_edit_dept', defaultval:'fun_getDeptName()', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'hidden', fieldLabel:'工序id', name:'fyj_process_quality__fyj_process_id', anchor:'100%'},
					{xtype:'datefield', fieldLabel:'生效时间', name:'fyj_process_quality__fyj_audit_date', format:'Y-m-d H:i:s', anchor:'100%', readOnly:true},
					{xtype:'hidden', fieldLabel:'主键', name:'fyj_process_quality__fyj_quality_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'货品id', name:'fyj_process_quality__fyj_product_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'报工人id', name:'fyj_process_quality__fyj_report_userid', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'生产工单id', name:'fyj_process_quality__fyj_work_id', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'编辑人', name:'fyj_process_quality__fyj_edit_user', defaultval:'fun_getUserName()', readOnly:true, anchor:'100%', maxLength:70},
					{xtype:'textfield', fieldLabel:'修改人', name:'fyj_process_quality__fyj_modify_user', readOnly:true, anchor:'100%', maxLength:70},
					{xtype:'datefield', fieldLabel:'修改时间', name:'fyj_process_quality__fyj_modify_date', format:'Y-m-d', anchor:'100%', readOnly:true},
					{xtype:'hidden', fieldLabel:'报工单id', name:'fyj_process_quality__fyj_report_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'客户编码', name:'fyj_process_quality__fyj_customer_code', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'客户id', name:'fyj_process_quality__fyj_customer_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'编辑人id', name:'fyj_process_quality__fyj_edit_userid', defaultval:'fun_getUserId()', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'来源id', name:'fyj_process_quality__fyj_src_id', anchor:'100%'}
				]
			}
			]
		},{
			anchor:'100%',
			border:false,
			layout:'column',
			baseCls:'xf-panel',
			iconCls:'x-tool-toggle', 
			title:'物料/工序',
			collapsible:false,
			collapsed:false,
			autoHeight:true,
			items:[{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'货品名称', name:'fyj_process_quality__fyj_product_name', readOnly:true, anchor:'100%', maxLength:150},
					{xtype:'textfield', fieldLabel:'型号', name:'fyj_process_quality__fyj_product_size', readOnly:true, anchor:'100%', maxLength:100}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'货品编码', name:'fyj_process_quality__fyj_product_code', readOnly:true, anchor:'100%', maxLength:100},
					{xtype:'textfield', fieldLabel:'单位', name:'fyj_process_quality__fyj_unit', readOnly:true, anchor:'100%', maxLength:50}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'规格', name:'fyj_process_quality__fyj_product_type', readOnly:true, anchor:'100%', maxLength:100},
					{xtype:'textfield', fieldLabel:'工序名称', name:'fyj_process_quality__fyj_process_name', readOnly:true, anchor:'100%', maxLength:50}
				]
			}
			]
		},{
			baseCls:'xf-panel',
			iconCls:'x-tool-toggle', 
			title:'检验',
			collapsible:false,
			collapsed:false,
			items:[{
			anchor:'100%',
			border:false,
			layout:'column',
			autoHeight:true,
			items:[{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'numberfield', fieldLabel:'质检数量', name:'fyj_process_quality__fyj_quality_num', allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', anchor:'100%', maxLength:22},
					{xtype:'numberfield', fieldLabel:'合格数量', name:'fyj_process_quality__fyj_pass_num', allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', anchor:'100%', maxLength:22},
					{xtype:'combo', fieldLabel:'检验结果', name:'fyj_process_quality__fyj_quality_result',
						anchor:'100%', editable:false, allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*',
						store: new Ext.data.SimpleStore({
							fields:['value','text'],
							data: Datafyj_quality_result
						}),
						emptyText: jx.star.select,
						mode: 'local',
						triggerAction: 'all',
						valueField: 'value',
						displayField: 'text',
						value: Datafyj_quality_result[0][0]},
					{xtype:'numberfield', fieldLabel:'接收数量', name:'fyj_process_quality__fyj_receive_num', allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', anchor:'100%', maxLength:22}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'trigger', fieldLabel:'检验人', name:'fyj_process_quality__fyj_sales_user', defaultval:'fun_getEmployeeName()',
						anchor:'100%', triggerClass:'x-form-search-trigger',
						maxLength:70, allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', editable:false,
						onTriggerClick: function() {
							var selcfg = {"pageType":"combogrid", "nodeId":"fyj_base_employee", "layoutPage":"/public/layout/layout_tree.js", "sourceField":"fyj_base_employee.fyj_employee_id;fyj_base_employee.fyj_employee_name", "targetField":"fyj_process_quality.fyj_sales_userid;fyj_sales_user;", "whereSql":"fyj_base_employee.fyj_auditing in ('1','3') and fyj_base_employee.fyj_is_out = '1'", "whereValue":"", "whereType":"", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_process_quality.fyj_sales_user"};
							JxSelect.createSelectWin(selcfg, this, 'node_fyj_process_quality_form');
						}},
					{xtype:'numberfield', fieldLabel:'不良数量', name:'fyj_process_quality__fyj_rejects_num', allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', anchor:'100%', maxLength:22},
					{xtype:'combo', fieldLabel:'判定结果', name:'fyj_process_quality__fyj_sentence_result',
						anchor:'100%', editable:false, allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*',
						store: new Ext.data.SimpleStore({
							fields:['value','text'],
							data: Datafyj_sentence_result
						}),
						emptyText: jx.star.select,
						mode: 'local',
						triggerAction: 'all',
						valueField: 'value',
						displayField: 'text',
						value: Datafyj_sentence_result[0][0]},
					{xtype:'numberfield', fieldLabel:'返工数量', name:'fyj_process_quality__fyj_rework_num', allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', anchor:'100%', maxLength:22}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'numberfield', fieldLabel:'报检数量', name:'fyj_process_quality__fyj_report_num', readOnly:true, anchor:'100%', maxLength:22},
					{xtype:'numberfield', fieldLabel:'良品率(%)', name:'fyj_process_quality__fyj_pass_rate', readOnly:true, anchor:'100%', maxLength:22},
					{xtype:'numberfield', fieldLabel:'不良率(%)', name:'fyj_process_quality__fyj_rejects_rate', readOnly:true, anchor:'100%', maxLength:22}
				]
			}
			]
		},{
			anchor:'100%',
			border:false,
			layout:'column',
			autoHeight:true,
			items:[{
				border:false,
				columnWidth:0.99,
				layout:'form',
				items:[
					{xtype:'textarea', fieldLabel:'备注', name:'fyj_process_quality__fyj_memo', anchor:'100%', height:60, maxLength:200}
				]
			}
			]
		}]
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
					{xtype:'textfield', fieldLabel:'订单号', name:'fyj_process_quality__fyj_order_code', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'textfield', fieldLabel:'客户订单号', name:'fyj_process_quality__fyj_customer_order', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'textfield', fieldLabel:'生产单号', name:'fyj_process_quality__fyj_work_code', readOnly:true, anchor:'100%', maxLength:50}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'客户名称', name:'fyj_process_quality__fyj_customer_name', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'numberfield', fieldLabel:'订单数量', name:'fyj_process_quality__fyj_order_num', readOnly:true, anchor:'100%', maxLength:22},
					{xtype:'numberfield', fieldLabel:'生产数量', name:'fyj_process_quality__fyj_work_num', readOnly:true, anchor:'100%', maxLength:22}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'datefield', fieldLabel:'预计交货日期', name:'fyj_process_quality__fyj_delivery_date', format:'Y-m-d', anchor:'100%', readOnly:true},
					{xtype:'textfield', fieldLabel:'报工单号', name:'fyj_process_quality__fyj_report_code', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'textfield', fieldLabel:'报工人', name:'fyj_process_quality__fyj_report_user', readOnly:true, anchor:'100%', maxLength:70}
				]
			}
			]
		}]
	}];
	
	config.param = {
		items: items,
		funid: 'fyj_process_quality'
	};

	config.param.formWidth = '100%';
	JxFormSub.formAddSub(config);

	config.initpage = function (formNode) {

	var myForm = formNode.page.getForm();
	var event = formNode.event;

	var fyj_quality_num = myForm.findField('fyj_process_quality__fyj_quality_num');
	var fyj_pass_num = myForm.findField('fyj_process_quality__fyj_pass_num');
	var fyj_rejects_num = myForm.findField('fyj_process_quality__fyj_rejects_num');
	var fyj_quality_result = myForm.findField('fyj_process_quality__fyj_quality_result');
	var fyj_sentence_result = myForm.findField('fyj_process_quality__fyj_sentence_result');
	var fyj_receive_num = myForm.findField('fyj_process_quality__fyj_receive_num');
	var fyj_rework_num = myForm.findField('fyj_process_quality__fyj_rework_num');

	fyj_quality_num.on('change', function (field) {
		var fyj_quality_num = parseFloat(myForm.findField('fyj_process_quality__fyj_quality_num').getValue());
		var fyj_report_num = parseFloat(myForm.findField('fyj_process_quality__fyj_report_num').getValue());
		var fyj_rejects_num = parseFloat(myForm.findField('fyj_process_quality__fyj_rejects_num').getValue());
		if (fyj_quality_num > fyj_report_num) {
			JxHint.alert(jx.project.tip119); //质检数量不能大于报检数量，不能执行
			myForm.findField('fyj_process_quality__fyj_quality_num').setValue('');
			return false;
		}
		var fyj_pass_num = fyj_quality_num - fyj_rejects_num;
		if (fyj_pass_num < 0) {
			JxHint.alert(jx.project.tip120); //合格数量不能大于质检数量，不能执行
			myForm.findField('fyj_process_quality__fyj_quality_num').setValue('');
			return false;
		}
		myForm.findField('fyj_process_quality__fyj_pass_num').setValue(fyj_pass_num);
		var fyj_pass_rate = (fyj_pass_num / fyj_quality_num) * 100;
		fyj_pass_rate = fyj_pass_rate.toFixed(2);
		myForm.findField('fyj_process_quality__fyj_pass_rate').setValue(fyj_pass_rate);
		var fyj_rejects_rate = (fyj_rejects_num / fyj_quality_num) * 100;
		fyj_rejects_rate = fyj_rejects_rate.toFixed(2);
		myForm.findField('fyj_process_quality__fyj_rejects_rate').setValue(fyj_rejects_rate);
	});

	fyj_pass_num.on('change', function (field) {
		var fyj_quality_num = parseFloat(myForm.findField('fyj_process_quality__fyj_quality_num').getValue());
		var fyj_pass_num = parseFloat(myForm.findField('fyj_process_quality__fyj_pass_num').getValue());
		if (fyj_pass_num > fyj_quality_num) {
			JxHint.alert(jx.project.tip120); //合格数量不能大于质检数量，不能执行
			myForm.findField('fyj_process_quality__fyj_pass_num').setValue('');
			return false;
		}
		var fyj_rejects_num = fyj_quality_num - fyj_pass_num;
		myForm.findField('fyj_process_quality__fyj_rejects_num').setValue(fyj_rejects_num);
		var fyj_pass_rate = (fyj_pass_num / fyj_quality_num) * 100;
		fyj_pass_rate = fyj_pass_rate.toFixed(2);
		myForm.findField('fyj_process_quality__fyj_pass_rate').setValue(fyj_pass_rate);
		var fyj_rejects_rate = (fyj_rejects_num / fyj_quality_num) * 100;
		fyj_rejects_rate = fyj_rejects_rate.toFixed(2);
		myForm.findField('fyj_process_quality__fyj_rejects_rate').setValue(fyj_rejects_rate);
		var fyj_sentence_result = myForm.findField('fyj_process_quality__fyj_sentence_result').getValue();
		if (fyj_sentence_result == '1') {
			var fyj_report_num = parseFloat(myForm.findField('fyj_process_quality__fyj_report_num').getValue());
			var fyj_receive_num = fyj_report_num - fyj_rejects_num;
			myForm.findField('fyj_process_quality__fyj_receive_num').setValue(fyj_receive_num);
			myForm.findField('fyj_process_quality__fyj_rework_num').setValue(fyj_rejects_num);
		}
	});

	fyj_rejects_num.on('change', function (field) {
		var fyj_quality_num = parseFloat(myForm.findField('fyj_process_quality__fyj_quality_num').getValue());
		var fyj_rejects_num = parseFloat(myForm.findField('fyj_process_quality__fyj_rejects_num').getValue());
		if (fyj_rejects_num > fyj_quality_num) {
			JxHint.alert(jx.project.tip121); //不良数量不能大于质检数量，不能执行
			myForm.findField('fyj_process_quality__fyj_rejects_num').setValue('');
			return false;
		}
		var fyj_pass_num = fyj_quality_num - fyj_rejects_num;
		myForm.findField('fyj_process_quality__fyj_pass_num').setValue(fyj_pass_num);
		var fyj_pass_rate = (fyj_pass_num / fyj_quality_num) * 100;
		fyj_pass_rate = fyj_pass_rate.toFixed(2);
		myForm.findField('fyj_process_quality__fyj_pass_rate').setValue(fyj_pass_rate);
		var fyj_rejects_rate = (fyj_rejects_num / fyj_quality_num) * 100;
		fyj_rejects_rate = fyj_rejects_rate.toFixed(2);
		myForm.findField('fyj_process_quality__fyj_rejects_rate').setValue(fyj_rejects_rate);
		var fyj_sentence_result = myForm.findField('fyj_process_quality__fyj_sentence_result').getValue();
		if (fyj_sentence_result == '1') {
			var fyj_report_num = parseFloat(myForm.findField('fyj_process_quality__fyj_report_num').getValue());
			var fyj_receive_num = fyj_report_num - fyj_rejects_num;
			myForm.findField('fyj_process_quality__fyj_receive_num').setValue(fyj_receive_num);
			myForm.findField('fyj_process_quality__fyj_rework_num').setValue(fyj_rejects_num);
		}
	});

	fyj_quality_result.on('change', function (field) {
		var fyj_quality_result = myForm.findField('fyj_process_quality__fyj_quality_result').getValue();
        var fyj_report_num = parseFloat(myForm.findField('fyj_process_quality__fyj_report_num').getValue());
		if (fyj_quality_result == '1') {
			myForm.findField('fyj_process_quality__fyj_sentence_result').setValue("1");
			
			var fyj_rejects_num = parseFloat(myForm.findField('fyj_process_quality__fyj_rejects_num').getValue());
			var fyj_receive_num = fyj_report_num - fyj_rejects_num;
			myForm.findField('fyj_process_quality__fyj_receive_num').setValue(fyj_receive_num);
			myForm.findField('fyj_process_quality__fyj_rework_num').setValue(fyj_rejects_num);
		} else if (fyj_quality_result == '2') {
			myForm.findField('fyj_process_quality__fyj_sentence_result').setValue("4");
			myForm.findField('fyj_process_quality__fyj_receive_num').setValue('0');
			myForm.findField('fyj_process_quality__fyj_rework_num').setValue(fyj_report_num);
		}
	});

	fyj_sentence_result.on('change', function (field) {
		var fyj_sentence_result = myForm.findField('fyj_process_quality__fyj_sentence_result').getValue();
		var fyj_report_num = parseFloat(myForm.findField('fyj_process_quality__fyj_report_num').getValue());
		if (fyj_sentence_result == '1') {
			var fyj_rejects_num = parseFloat(myForm.findField('fyj_process_quality__fyj_rejects_num').getValue());
			var fyj_receive_num = fyj_report_num - fyj_rejects_num;
			myForm.findField('fyj_process_quality__fyj_receive_num').setValue(fyj_receive_num);
			myForm.findField('fyj_process_quality__fyj_rework_num').setValue(fyj_rejects_num);
		} else if (fyj_sentence_result == '4') {
			myForm.findField('fyj_process_quality__fyj_receive_num').setValue('0');
			myForm.findField('fyj_process_quality__fyj_rework_num').setValue(fyj_report_num);
		}
	});

	fyj_receive_num.on('change', function (field) {
		var fyj_report_num = parseFloat(myForm.findField('fyj_process_quality__fyj_report_num').getValue());
		var fyj_receive_num = parseFloat(myForm.findField('fyj_process_quality__fyj_receive_num').getValue());
		var fyj_rework_num = fyj_report_num - fyj_receive_num;
		if (fyj_receive_num > fyj_report_num) {
			JxHint.alert(jx.project.tip122); //接收数量不能大于报检数量，不能执行
			myForm.findField('fyj_process_quality__fyj_receive_num').setValue('');
			return false;
		}
		myForm.findField('fyj_process_quality__fyj_receive_num').setValue(fyj_receive_num);
		myForm.findField('fyj_process_quality__fyj_rework_num').setValue(fyj_rework_num);
	});

	fyj_rework_num.on('change', function (field) {
		var fyj_report_num = parseFloat(myForm.findField('fyj_process_quality__fyj_report_num').getValue());
		var fyj_rework_num = parseFloat(myForm.findField('fyj_process_quality__fyj_rework_num').getValue());
		var fyj_receive_num = fyj_report_num - fyj_rework_num;
		if (fyj_rework_num > fyj_report_num) {
			JxHint.alert(jx.project.tip123); //返工数量不能大于报检数量，不能执行
			myForm.findField('fyj_process_quality__fyj_receive_num').setValue('');
			return false;
		}
		myForm.findField('fyj_process_quality__fyj_receive_num').setValue(fyj_receive_num);
		myForm.findField('fyj_process_quality__fyj_rework_num').setValue(fyj_rework_num);
	});
    
    event.on('afteraudit', function (formNode) {
        var myform = event.form;
        var self = this;
        //refreshForm()是定义在Formevent.js中的一个自定义通用方法，通过事件aftersave驱动对该方法的调用，完成表单刷新
        var grid = myform.myGrid;
        grid.getStore().reload();
        self.refreshForm();
    });
};
	
	return new Jxstar.FormNode(config);
}