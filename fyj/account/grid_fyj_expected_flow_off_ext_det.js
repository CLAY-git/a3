Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Datafyj_customer_account = Jxstar.findComboData('fyj_customer_account');

	var cols = [
	{col:{header:'单据类型', width:68, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_customer_account
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_customer_account[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_customer_account.length; i++) {
				if (Datafyj_customer_account[i][0] == value)
					return Datafyj_customer_account[i][1];
			}
		}}, field:{name:'fyj_expected_flow_off_ext_det__fyj_order_type',type:'string'}},
	{col:{header:'来源单号', width:132, sortable:true}, field:{name:'fyj_expected_flow_off_ext_det__fyj_src_code',type:'string'}},
	{col:{header:'订单号', width:139, sortable:true}, field:{name:'fyj_expected_flow_off_ext_det__fyj_order_code',type:'string'}},
	{col:{header:'货品编码', width:130, sortable:true}, field:{name:'fyj_expected_flow_off_ext_det__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:145, sortable:true}, field:{name:'fyj_expected_flow_off_ext_det__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:100, sortable:true}, field:{name:'fyj_expected_flow_off_ext_det__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:100, sortable:true}, field:{name:'fyj_expected_flow_off_ext_det__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:53, sortable:true}, field:{name:'fyj_expected_flow_off_ext_det__fyj_unit',type:'string'}},
	{col:{header:'出库数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_expected_flow_off_ext_det__fyj_out_num',type:'float'}},
	{col:{header:'单价', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_expected_flow_off_ext_det__fyj_price',type:'float'}},
	{col:{header:'出库金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_expected_flow_off_ext_det__fyj_money',type:'float'}},
	{col:{header:'待核销金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_expected_flow_off_ext_det__fyj_not_money',type:'float'}},
	{col:{header:'*核销金额', width:100, sortable:true, align:'right',
		editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.NumberField({
			maxLength:22, allowBlank:false
		}),renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_expected_flow_off_ext_det__fyj_flow_money',type:'float'}},
	{col:{header:'备注', width:192, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:200
		})}, field:{name:'fyj_expected_flow_off_ext_det__fyj_memo',type:'string'}},
	{col:{header:'来源单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_expected_flow_off_ext_det__fyj_src_id',type:'string'}},
	{col:{header:'核销单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_expected_flow_off_ext_det__fyj_off_id',type:'string'}},
	{col:{header:'订单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_expected_flow_off_ext_det__fyj_order_id',type:'string'}},
	{col:{header:'订单明细id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_expected_flow_off_ext_det__fyj_order_det_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_expected_flow_off_ext_det__fyj_det_id',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_expected_flow_off_ext_det__fyj_product_id',type:'string'}},
	{col:{header:'来源明细id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_expected_flow_off_ext_det__fyj_src_det_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '1',
		isshow: '1',
		funid: 'fyj_expected_flow_off_ext_det'
	};
	
	config.param.substat = true;

	config.eventcfg = {
    dataImportParam: function (srcNodeId) {
		var pform = JxUtil.getParentForm(this.grid);
		var fyj_customer_id = pform.get('fyj_expected_flow_off__fyj_customer_id');
		var fyj_off_id = pform.get('fyj_expected_flow_off__fyj_off_id');
        var options = {
			whereSql: "v_sales_items.fyj_customer_id = ? and v_sales_items.fyj_need_flow = '1' and v_sales_items.fyj_det_id not in (select fyj_src_det_id from fyj_expected_flow_off_ext_det where fyj_off_id = ?)",
			whereValue: fyj_customer_id+";"+fyj_off_id,
			whereType: 'string;string',
        };
        return options;
    }
}

config.initpage = function (gridNode) {
    var grid = gridNode.page;
    var event = gridNode.event;
    event.on('aftersave', function(e) {
        var params = "funid=fyj_expected_flow_off_ext_det&eventcode=updateMainAccMoney&fyj_off_id="+e.grid.fkValue;
        var hdcall = function(data){
            var pform = JxUtil.getParentForm(e.grid);
            pform.findField('fyj_expected_flow_off__fyj_toff_money').osetValue(data.fyj_actually_money);
        }
        Request.postRequest(params, hdcall);
    });
    
    event.on('afterdelete', function(e) {
        var params = "funid=fyj_expected_flow_off_ext_det&eventcode=updateMainAccMoney&fyj_off_id="+e.grid.fkValue;
        var hdcall = function(data){
            var pform = JxUtil.getParentForm(e.grid);
            pform.findField('fyj_expected_flow_off__fyj_toff_money').osetValue(data.fyj_actually_money);
        }
        Request.postRequest(params, hdcall);
    });
}
		
	return new Jxstar.GridNode(config);
}