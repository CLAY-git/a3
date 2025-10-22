Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'序列号', width:329, sortable:true}, field:{name:'fyj_order_sn__fyj_sn_code',type:'string'}},
	{col:{header:'库位编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_order_sn__fyj_location_code',type:'string'}},
	{col:{header:'库位名称', width:100, sortable:true, hidden:true}, field:{name:'fyj_order_sn__fyj_location_name',type:'string'}},
	{col:{header:'批号', width:100, sortable:true, hidden:true}, field:{name:'fyj_order_sn__fyj_batch_code',type:'string'}},
	{col:{header:'编辑人', width:100, sortable:true, hidden:true}, field:{name:'fyj_order_sn__fyj_edit_user',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_order_sn__fyj_edit_date',type:'date'}},
	{col:{header:'编辑部门', width:100, sortable:true, hidden:true}, field:{name:'fyj_order_sn__fyj_edit_dept',type:'string'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_order_sn__fyj_edit_deptid',type:'string'}},
	{col:{header:'来源单据id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_order_sn__fyj_src_id',type:'string'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_order_sn__fyj_edit_userid',type:'string'}},
	{col:{header:'来源明细id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_order_sn__fyj_src_det_id',type:'string'}},
	{col:{header:'库位id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_order_sn__fyj_location_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_order_sn__fyj_sn_id',type:'string'}},
	{col:{header:'货品编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_order_sn__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:100, sortable:true, hidden:true}, field:{name:'fyj_order_sn__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:100, sortable:true, hidden:true}, field:{name:'fyj_order_sn__fyj_product_size',type:'string'}},
	{col:{header:'仓库', width:100, sortable:true, hidden:true}, field:{name:'fyj_order_sn__fyj_house_name',type:'string'}},
	{col:{header:'仓库id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_order_sn__fyj_house_id',type:'string'}},
	{col:{header:'条码库主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_order_sn__barcode_list_id',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_order_sn__fyj_product_id',type:'string'}},
	{col:{header:'规格', width:100, sortable:true, hidden:true}, field:{name:'fyj_order_sn__fyj_product_type',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '1',
		isshow: '1',
		funid: 'fyj_order_sn_entrust_back'
	};
	
	
	config.initpage = function (gridNode) {
    var event = gridNode.event;

    event.on('beforedelete', function (ge, records) {
        var auditing = window.auditing;
        if (auditing == '1' || auditing == '3') {
            JxHint.alert(jx.project.tip24); //单据已提交，不能删除
            return false;
        }
        return true;
    });

    event.on('afterdelete', function (ge, records) {
        var src_grid = window.grid;
        src_grid.getStore().reload();
    });

    event.on('afterimport', function (ge, records) {
        var src_grid = window.grid;
        src_grid.getStore().reload();
    });

    event.on('beforeimport', function (ge, records) {
        var auditing = window.auditing;
        if (auditing == '1' || auditing == '3') {
            JxHint.alert(jx.project.tip25); //单据已提交，不能再导入条码
            return false;
        }
        return true;
    });

};

config.eventcfg = {
    clearAllSn: function () {
        var grid = this.grid;
        var auditing = window.auditing;
        var src_grid = window.grid;
        if (auditing == '1' || auditing == '3') {
            JxHint.alert(jx.project.tip24); //单据已提交，不能删除
            return false;
        }
        var r = confirm(jx.project.tip26) //此动作将会清除所有数据，确认继续吗？
            if (r == true) {
                var src_id = window.src_id;
                var params = 'funid=fyj_order_sn_entrust_back&pagetype=editgrid&eventcode=clearAllSn&fyj_det_id=' + src_id;
                var endcall = function (data) {
                    grid.getStore().reload();
                    src_grid.getStore().reload();
                };
                //发送请求
                Request.postRequest(params, endcall);
            }
    },
    //数据导入查询扩展
    dataImportParam: function () {
        var pform = JxUtil.getParentForm(this.grid);
        var src_id = window.src_id;
        var product_id = window.product_id;
        var location_id = window.location_id;
        var batch_code = window.batch_code;
        var house_id = window.house_id;
        var whereSql = "fyj_barcode_list.fyj_product_id = ? and fyj_barcode_list.fyj_house_id = ? and ifnull(fyj_barcode_list.fyj_batch_code,'') = ifnull(?,'') and ifnull(fyj_location_id,'') = ifnull(?,'') and fyj_barcode_list.fyj_sn_code not in (select fyj_sn_code from fyj_order_sn where fyj_src_det_id = ?)";
        var whereValue = product_id + ";" + house_id + ";" + batch_code + ";" + location_id + ";" + src_id;
        var whereType = "string;string;string;string;string";
        var options = {
            whereSql: whereSql,
            whereValue: whereValue,
            whereType: whereType,
        };
        return options;
    }

};
config.toolext = function (node, tbar, extItems) {
    //查询数据
    var query = function (tbar) {
        var getValue = function (name) {
            var obj = tbar.find('name', name)[0];
            if (Ext.isEmpty(obj))
                return '';
            return obj.getValue();
        };
        var barcode = getValue('fyj_sn_code');
         if(!barcode||barcode.length<=0){
             return true;
         }
        tbar.find('name', 'fyj_sn_code')[0].setValue('');
        var self = node.page;
        //取得主窗口的数据

        //来源单据明细ID
        var main_id = window.main_id;
        var src_id = window.src_id;
        var auditing = window.auditing;
        var srcgrid = window.grid;
        var fun_id = window.fun_id;
        if (auditing == '1' || auditing == '3') {
            JxHint.alert(jx.project.tip27); //单据已提交，不能新增
            return false;
        }
        var params = "funid=fyj_order_sn_entrust_back&eventcode=createSNCode&barcode=" + barcode + "&fun_id=" + fun_id + "&src_id=" + src_id;
        //alert("请求参数"+params);
        var endcall = function () {
            node.page.getStore().reload();
            srcgrid.getStore().reload();
        };
        //发送请求
        Request.postRequest(params, endcall);
    };

    tbar.initialConfig.name = 'jxstar010118_tool_qv';
    //这个名称必须要以"_qv"为后缀，否则选择窗口选择不到值
    var items = [{
            xtype: 'tbtext',
            text: jx.project.tip28
        }, {
            xtype: 'textfield',
            fieldLabel: jx.project.tip29,
            name: 'fyj_sn_code',
            stateful: true,
            readOnly: false,
            editable: true,
            anchor: '100%',
            maxLength: 20,
            listeners: {
                specialkey: function (field, e) {
                    if (e.getKey() == e.ENTER) {
                        query(tbar);
                    }
                }
            }
        }, {
            xtype: 'tbseparator'
        }
    ];
    for (var i = 0; i < items.length; i++) {
        tbar.insert(i + 1, items[i]);
    }

};
		
	return new Jxstar.GridNode(config);
}