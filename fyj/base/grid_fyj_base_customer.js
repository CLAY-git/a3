Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Dataaudit = Jxstar.findComboData('audit');
	var Datapay_terms = Jxstar.findComboData('pay_terms');
	var Datacustomer_level = Jxstar.findComboData('customer_level');

	var cols = [
	{col:{header:'状态', width:89, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Dataaudit
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Dataaudit[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Dataaudit.length; i++) {
				if (Dataaudit[i][0] == value)
					return Dataaudit[i][1];
			}
		}}, field:{name:'fyj_base_customer__fyj_auditing',type:'string'}},
	{col:{header:'客户编码', width:126, sortable:true}, field:{name:'fyj_base_customer__fyj_customer_code',type:'string'}},
	{col:{header:'客户名称', width:127, sortable:true}, field:{name:'fyj_base_customer__fyj_customer_name',type:'string'}},
	{col:{header:'客户简称', width:157, sortable:true}, field:{name:'fyj_base_customer__fyj_customer_jname',type:'string'}},
	{col:{header:'收款条件', width:137, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datapay_terms
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datapay_terms[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datapay_terms.length; i++) {
				if (Datapay_terms[i][0] == value)
					return Datapay_terms[i][1];
			}
		}}, field:{name:'fyj_base_customer__fyj_pay_terms',type:'string'}},
	{col:{header:'客户等级', width:136, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datacustomer_level
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datacustomer_level[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datacustomer_level.length; i++) {
				if (Datacustomer_level[i][0] == value)
					return Datacustomer_level[i][1];
			}
		}}, field:{name:'fyj_base_customer__fyj_customer_level',type:'string'}},
	{col:{header:'法人代表', width:139, sortable:true}, field:{name:'fyj_base_customer__fyj_legal_representative',type:'string'}},
	{col:{header:'开户银行', width:140, sortable:true}, field:{name:'fyj_base_customer__fyj_depositary_bank',type:'string'}},
	{col:{header:'银行账号', width:196, sortable:true, hidden:true}, field:{name:'fyj_base_customer__fyj_bank_account',type:'string'}},
	{col:{header:'社会信用代码', width:138, sortable:true}, field:{name:'fyj_base_customer__fyj_social_credit_code',type:'string'}},
	{col:{header:'业务员', width:100, sortable:true}, field:{name:'fyj_base_customer__fyj_sales_user',type:'string'}},
	{col:{header:'编辑人', width:100, sortable:true}, field:{name:'fyj_base_customer__fyj_edit_user',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_base_customer__fyj_edit_date',type:'date'}},
	{col:{header:'编辑部门', width:144, sortable:true}, field:{name:'fyj_base_customer__fyj_edit_dept',type:'string'}},
	{col:{header:'备注', width:196, sortable:true}, field:{name:'fyj_base_customer__fyj_memo',type:'string'}},
	{col:{header:'业务员id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_customer__fyj_sales_userid',type:'string'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_customer__fyj_edit_userid',type:'string'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_customer__fyj_edit_deptid',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_customer__fyj_customer_id',type:'string'}},
	{col:{header:'修改人', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_customer__fyj_modify_user',type:'string'}},
	{col:{header:'修改时间', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_base_customer__fyj_modify_date',type:'date'}},
	{col:{header:'修改人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_customer__fyj_modify_userid',type:'string'}},
	{col:{header:'未核销金额', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_base_customer__fyj_not_money',type:'float'}},
	{col:{header:'开票公司名', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_customer__fyj_invoice_company',type:'string'}},
	{col:{header:'纳税人识别号', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_customer__fyj_taxpayer_code',type:'string'}},
	{col:{header:'开票地址', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_customer__fyj_billing_address',type:'string'}},
	{col:{header:'开票电话', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_customer__fyj_invoice_phone',type:'string'}},
	{col:{header:'电票接收手机', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_customer__fyj_receive_phone',type:'string'}},
	{col:{header:'电票接收邮箱', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_customer__fyj_receive_email',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_base_customer'
	};
	
	
	config.eventcfg = { 
	revokeOrder: function(){
        var self = this; 
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records)) return;
        var hdcall = function(){
            var endcall = function(data) {
                self.grid.getStore().reload();
            };
            //发送请求
            var params = 'funid=fyj_base_customer&eventcode=revokeOrder';
            for (var i = 0; i < records.length; i++) { 
                params += '&keyid='+records[i].get('fyj_base_customer__fyj_customer_id'); 
                var auditing = records[i].get('fyj_base_customer__fyj_auditing');
                if(auditing!='3'){
                    JxHint.alert(jx.project.notcheck);//该单据未审核，不能执行
                    return ;
                }
            }
            Request.postRequest(params, endcall);
        }
        Ext.Msg.confirm(jx.base.hint,jx.project.checktip, function(btn) {//确定撤回当前记录吗
            if (btn == 'yes') hdcall();
        });      
    }
}
		
	return new Jxstar.GridNode(config);
}